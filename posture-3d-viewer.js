import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

const MODEL_URL = "./models/skin.obj";
const VIEW_ORDER = ["front", "right", "back", "left"];
const VIEW_ROTATIONS = {
  front: 0,
  right: -Math.PI / 2,
  back: Math.PI,
  left: Math.PI / 2,
};
const FIXED_POLAR_ANGLE = Math.PI / 2 - 0.06;
const SVG_NS = "http://www.w3.org/2000/svg";
const OVERLAY_COLORS = {
  normal: "#39b8ff",
  abnormal: "#ff6678",
  midline: "#f4cb5d",
  text: "#dce8ff",
  textSoft: "#9fc6ff",
};

let viewer;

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

class PostureViewer3D {
  constructor(stage) {
    this.stage = stage;
    this.canvasHost = stage.querySelector("[data-posture-3d-canvas]");
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvasHost.appendChild(this.renderer.domElement);

    this.annotationLayer = document.createElement("div");
    this.annotationLayer.className = "posture-annotation-layer";
    this.annotationSvg = document.createElementNS(SVG_NS, "svg");
    this.annotationSvg.setAttribute("viewBox", "0 0 100 100");
    this.annotationSvg.setAttribute("preserveAspectRatio", "none");
    this.annotationLabels = document.createElement("div");
    this.annotationLabels.className = "posture-annotation-labels";
    this.annotationLayer.append(this.annotationSvg, this.annotationLabels);
    this.stage.appendChild(this.annotationLayer);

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
    this.radius = 1.4;
    this.baseDistance = 4.8;
    this.modelSize = new THREE.Vector3(1, 2.8, 1);
    this.targetY = 0;
    this.currentView = "front";
    this.currentAnnotation = null;
    this.currentOrbitAngle = VIEW_ROTATIONS.front;
    this.targetOrbitAngle = VIEW_ROTATIONS.front;
    this.isViewAnimating = false;
    this.pendingViewRequest = null;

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
        const scale = 2.35 / maxDim;
        object.scale.setScalar(scale);

        box.setFromObject(object);
        box.getCenter(center);
        object.position.sub(center);

        box.setFromObject(object);
        const scaledSize = box.getSize(new THREE.Vector3());
        this.modelSize.copy(scaledSize);
        this.radius = Math.max(scaledSize.x, scaledSize.y, scaledSize.z) * 0.5 || 1.3;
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
    this.baseDistance = Math.max(verticalFit, horizontalFit) * 1.18 + depthPadding;
    this.controls.minDistance = this.baseDistance * 0.78;
    this.controls.maxDistance = this.baseDistance * 1.65;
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

  setAnnotation(annotation) {
    this.currentAnnotation = annotation || null;
    this.renderAnnotations();
  }

  renderAnnotations() {
    this.annotationSvg.innerHTML = "";
    this.annotationLabels.innerHTML = "";

    const annotation = this.currentAnnotation;
    if (!annotation || annotation.view !== this.currentView) return;

    const pointMap = new Map(annotation.points.map((point) => [point.id, point]));
    const appendLine = (segment, dashed = false) => {
      const start = this.resolveCoord(segment.from, segment.fromCoord, pointMap);
      const end = this.resolveCoord(segment.to, segment.toCoord, pointMap);
      if (!start || !end) return;
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", start.x);
      line.setAttribute("y1", start.y);
      line.setAttribute("x2", end.x);
      line.setAttribute("y2", end.y);
      line.setAttribute("stroke", this.resolveColor(segment.colorType));
      line.setAttribute("stroke-width", dashed ? "0.85" : "1.1");
      line.setAttribute("stroke-linecap", "round");
      if (dashed) line.setAttribute("stroke-dasharray", segment.colorType === "midline" ? "2.4 1.5" : "1.8 1.8");
      line.setAttribute("opacity", dashed ? "0.96" : "1");
      this.annotationSvg.appendChild(line);
    };

    annotation.dashedLines.forEach((line) => appendLine(line, true));
    annotation.lines.forEach((line) => appendLine(line, false));

    annotation.points.forEach((point) => {
      const outer = document.createElementNS(SVG_NS, "circle");
      outer.setAttribute("cx", point.x);
      outer.setAttribute("cy", point.y);
      outer.setAttribute("r", "1.55");
      outer.setAttribute("fill", "rgba(2,9,19,0.96)");
      outer.setAttribute("stroke", this.resolveColor(point.colorType || "normal"));
      outer.setAttribute("stroke-width", "0.75");
      this.annotationSvg.appendChild(outer);

      const inner = document.createElementNS(SVG_NS, "circle");
      inner.setAttribute("cx", point.x);
      inner.setAttribute("cy", point.y);
      inner.setAttribute("r", "0.58");
      inner.setAttribute("fill", this.resolveColor(point.colorType || "normal"));
      this.annotationSvg.appendChild(inner);
    });

    annotation.labels.forEach((label) => {
      const node = document.createElement("span");
      node.className = `posture-annotation-label posture-annotation-label--${label.tone || "normal"} posture-annotation-label--${label.align || "center"}`;
      node.textContent = label.text;
      node.style.left = `${label.x}%`;
      node.style.top = `${label.y}%`;
      this.annotationLabels.appendChild(node);
    });
  }

  resolveCoord(pointId, coord, pointMap) {
    if (coord) return coord;
    if (!pointId) return null;
    return pointMap.get(pointId) || null;
  }

  resolveColor(type) {
    return OVERLAY_COLORS[type] || OVERLAY_COLORS.normal;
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

window.syncPostureModelViewer = function syncPostureModelViewer(view) {
  let nextView = view;
  let nextAnnotation = null;
  let previousView = null;
  if (typeof view === "object" && view !== null) {
    nextView = view.view;
    nextAnnotation = view.annotation || null;
    previousView = view.previousView || null;
  }
  const stage = document.querySelector("[data-posture-3d-stage]");
  if (!stage) {
    if (viewer) {
      viewer.dispose();
      viewer = null;
    }
    return;
  }

  if (!viewer || viewer.stage !== stage) {
    if (viewer) viewer.dispose();
    viewer = new PostureViewer3D(stage);
  }

  viewer.setAnnotation(nextAnnotation);
  viewer.setView(nextView, { instant: !viewer.model, previousView });
};

window.requestAnimationFrame(() => {
  const activeViewButton = document.querySelector("[data-posture-view].is-active");
  if (document.body.dataset.activeReport === "posture" && activeViewButton) {
    window.syncPostureModelViewer({ view: activeViewButton.dataset.postureView });
  }
});
