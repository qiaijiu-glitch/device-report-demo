import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { circumferenceAnnotationMap } from "./circumference-annotations.js";

const MODEL_URL = "./models/B222.obj";
const VIEW_ORDER = ["front", "right", "back", "left"];
const VIEW_ROTATIONS = {
  front: 0,
  right: -Math.PI / 2,
  back: Math.PI,
  left: Math.PI / 2,
};
const FIXED_POLAR_ANGLE = Math.PI / 2 - 0.06;
const SVG_NS = "http://www.w3.org/2000/svg";
const GIRTH_COLORS = {
  active: "#7cb0ff",
  idle: "rgba(124, 176, 255, 0.35)",
  text: "#dce8ff",
  textSoft: "rgba(220, 232, 255, 0.62)",
};

const viewers = new Map();

function normalizedAngle(angle) {
  let next = angle;
  while (next > Math.PI) next -= Math.PI * 2;
  while (next < -Math.PI) next += Math.PI * 2;
  return next;
}

function shortestAngle(from, to) {
  let delta = normalizedAngle(to) - normalizedAngle(from);
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

class GirthViewer3D {
  constructor(stage) {
    this.stage = stage;
    this.canvasHost = stage.querySelector("[data-girth-3d-canvas]");
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvasHost.appendChild(this.renderer.domElement);

    this.overlay = document.createElement("div");
    this.overlay.className = "girth-annotation-layer";
    this.overlaySvg = document.createElementNS(SVG_NS, "svg");
    this.overlaySvg.setAttribute("viewBox", "0 0 100 100");
    this.overlaySvg.setAttribute("preserveAspectRatio", "none");
    this.overlaySvg.style.pointerEvents = "auto";
    this.overlayLabels = document.createElement("div");
    this.overlayLabels.className = "girth-annotation-labels";
    this.overlay.append(this.overlaySvg, this.overlayLabels);
    this.stage.appendChild(this.overlay);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enablePan = false;
    this.controls.enableZoom = true;
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.85;
    this.controls.minPolarAngle = FIXED_POLAR_ANGLE;
    this.controls.maxPolarAngle = FIXED_POLAR_ANGLE;
    this.controls.target.set(0, 0, 0);

    this.root = new THREE.Group();
    this.scene.add(this.root);

    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0xd9e4ff, 1.25);
    key.position.set(2.6, 3.4, 3.2);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0x8eb6ff, 0.52);
    fill.position.set(-2.2, 1.5, 2.4);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 0.42);
    rim.position.set(0, 2.2, -3.2);
    this.scene.add(rim);

    this.loader = new OBJLoader();
    this.model = null;
    this.baseDistance = 4.8;
    this.modelSize = new THREE.Vector3(1, 2.8, 1);
    this.targetY = 0;
    this.currentView = "front";
    this.currentOrbitAngle = VIEW_ROTATIONS.front;
    this.targetOrbitAngle = VIEW_ROTATIONS.front;
    this.isViewAnimating = false;
    this.pendingViewRequest = null;
    this.annotationState = {
      selectedId: null,
      visibleIds: [],
      values: {},
      showLabels: false,
      forceFrontAll: false,
    };

    this.handleResize = this.handleResize.bind(this);
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
    this.loadModel();
    this.animate();
  }

  loadModel() {
    this.loader.load(
      MODEL_URL,
      (object) => {
        const material = new THREE.MeshStandardMaterial({
          color: 0xc8ced8,
          roughness: 0.82,
          metalness: 0.04,
        });

        object.traverse((child) => {
          if (!child.isMesh) return;
          child.material = material;
          child.castShadow = false;
          child.receiveShadow = false;
          if (child.geometry && !child.geometry.attributes.normal) {
            child.geometry.computeVertexNormals();
          }
        });

        const box = new THREE.Box3().setFromObject(object);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.4 / maxDim;
        object.scale.setScalar(scale);

        box.setFromObject(object);
        box.getCenter(center);
        object.position.sub(center);

        box.setFromObject(object);
        const scaledSize = box.getSize(new THREE.Vector3());
        this.modelSize.copy(scaledSize);
        this.targetY = 0;
        this.updateFraming();

        if (this.model) this.root.remove(this.model);
        this.model = object;
        this.root.add(object);
        if (this.pendingViewRequest) {
          const pending = this.pendingViewRequest;
          this.pendingViewRequest = null;
          this.setView(pending.view, pending);
        } else {
          this.setView(this.currentView, { instant: true });
        }
      },
      undefined,
      () => {
        this.canvasHost.dataset.modelError = "true";
      }
    );
  }

  setView(view, options = {}) {
    const { instant = false, previousView = null } = options;
    this.currentView = VIEW_ORDER.includes(view) ? view : "front";
    if (!this.model) {
      this.pendingViewRequest = { view: this.currentView, instant, previousView };
      return;
    }

    const nextAngle = VIEW_ROTATIONS[this.currentView];

    if (instant) {
      this.currentOrbitAngle = nextAngle;
      this.targetOrbitAngle = nextAngle;
      this.applyOrbitPosition(this.currentOrbitAngle);
      this.controls.target.set(0, this.targetY, 0);
      this.isViewAnimating = false;
      return;
    }

    if (previousView && VIEW_ROTATIONS[previousView] !== undefined) {
      this.currentOrbitAngle = VIEW_ROTATIONS[previousView];
      this.applyOrbitPosition(this.currentOrbitAngle);
    }

    const delta = shortestAngle(this.currentOrbitAngle, nextAngle);
    this.targetOrbitAngle = this.currentOrbitAngle + delta;
    this.controls.target.set(0, this.targetY, 0);
    this.isViewAnimating = true;
    this.renderAnnotations();
  }

  handleResize() {
    const width = this.canvasHost.clientWidth || this.stage.clientWidth || 1;
    const height = this.canvasHost.clientHeight || this.stage.clientHeight || 1;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    if (this.model) {
      this.updateFraming();
      this.setView(this.currentView, { instant: true });
    }
  }

  updateFraming() {
    const aspect = this.camera.aspect || 1;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const verticalFit = (this.modelSize.y * 0.5) / Math.tan(fov * 0.5);
    const horizontalFit = (this.modelSize.x * 0.5) / (Math.tan(fov * 0.5) * aspect);
    const depthPadding = this.modelSize.z * 0.45;
    this.baseDistance = Math.max(verticalFit, horizontalFit) * 1.16 + depthPadding;
    this.controls.minDistance = this.baseDistance * 0.78;
    this.controls.maxDistance = this.baseDistance * 1.65;
  }

  setAnnotations(state = {}) {
    this.annotationState = {
      selectedId: state.selectedId || null,
      visibleIds: Array.isArray(state.visibleIds) ? state.visibleIds : [],
      values: state.values || {},
      showLabels: Boolean(state.showLabels),
      forceFrontAll: Boolean(state.forceFrontAll),
    };
    this.renderAnnotations();
  }

  renderAnnotations() {
    this.overlaySvg.innerHTML = "";
    this.overlayLabels.innerHTML = "";

    const { selectedId, visibleIds, values, showLabels, forceFrontAll } = this.annotationState;
    const ids = visibleIds.filter((id) => {
      const item = circumferenceAnnotationMap[id];
      if (!item) return false;
      if (forceFrontAll && this.currentView === "front") return true;
      return item.view === this.currentView;
    });
    if (!ids.length) return;

    ids.forEach((id) => {
      const item = circumferenceAnnotationMap[id];
      const render = item?.ringPosition?.render;
      if (!item || !render) return;
      const active = selectedId === id;

      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", `${50 - render.width / 2}`);
      line.setAttribute("x2", `${50 + render.width / 2}`);
      line.setAttribute("y1", `${render.top}`);
      line.setAttribute("y2", `${render.top}`);
      line.setAttribute("stroke", active ? GIRTH_COLORS.active : GIRTH_COLORS.idle);
      line.setAttribute("stroke-width", active ? "1.2" : "0.8");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("opacity", active ? "1" : "0.72");
      line.setAttribute("data-girth-annotation-id", id);
      line.style.pointerEvents = "stroke";
      line.style.cursor = "pointer";
      if (active) line.setAttribute("filter", "drop-shadow(0 0 4px rgba(124, 176, 255, 0.65))");
      line.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("girth-annotation-select", { detail: { id } }));
      });
      this.overlaySvg.appendChild(line);

      if (showLabels) {
        const label = document.createElement("span");
        const value = values[id] ?? item.value;
        label.className = `girth-annotation-label ${active ? "is-active" : ""} girth-annotation-label--${item.label?.render?.align || "left"}`;
        label.style.left = `${item.label?.render?.x ?? 70}%`;
        label.style.top = `${item.label?.render?.y ?? render.top}%`;
        label.innerHTML = `<b>${item.name}</b><em>${Number(value).toFixed(1)} ${item.unit}</em>`;
        this.overlayLabels.appendChild(label);
      }
    });
  }

  applyOrbitPosition(angle) {
    const distance = this.baseDistance;
    const horizontalDistance = Math.sin(FIXED_POLAR_ANGLE) * distance;
    const y = Math.cos(FIXED_POLAR_ANGLE) * distance + this.targetY;
    this.camera.position.set(
      Math.sin(angle) * horizontalDistance,
      y,
      Math.cos(angle) * horizontalDistance
    );
    this.camera.lookAt(0, this.targetY, 0);
    this.controls.update();
  }

  animate() {
    if (!this.renderer) return;
    this.raf = window.requestAnimationFrame(() => this.animate());
    if (this.isViewAnimating) {
      this.controls.enabled = false;
      this.currentOrbitAngle += shortestAngle(this.currentOrbitAngle, this.targetOrbitAngle) * 0.14;
      this.applyOrbitPosition(this.currentOrbitAngle);
      if (Math.abs(shortestAngle(this.currentOrbitAngle, this.targetOrbitAngle)) < 0.01) {
        this.currentOrbitAngle = this.targetOrbitAngle;
        this.applyOrbitPosition(this.currentOrbitAngle);
        this.isViewAnimating = false;
        this.controls.enabled = true;
      }
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.handleResize);
    this.controls.dispose();
    this.renderer.dispose();
    this.canvasHost.innerHTML = "";
  }
}

window.syncGirthModelViewers = function syncGirthModelViewers(view) {
  let nextView = view;
  let previousView = null;
  let annotationState = null;
  if (typeof view === "object" && view !== null) {
    nextView = view.view;
    previousView = view.previousView || null;
    annotationState = view.annotations || null;
  }
  const stages = Array.from(document.querySelectorAll("[data-girth-3d-stage]"));
  for (const [stage, viewer] of viewers.entries()) {
    if (!stages.includes(stage)) {
      viewer.dispose();
      viewers.delete(stage);
    }
  }

  stages.forEach((stage) => {
    if (!viewers.has(stage)) {
      viewers.set(stage, new GirthViewer3D(stage));
    }
    viewers.get(stage)?.setAnnotations(annotationState || {});
    viewers.get(stage)?.setView(nextView, { instant: !viewers.get(stage)?.model, previousView });
  });
};

window.requestAnimationFrame(() => {
  if (document.body.dataset.activeReport === "girth") {
    window.syncGirthModelViewers?.("front");
  }
});
