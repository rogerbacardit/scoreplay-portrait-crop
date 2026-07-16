figma.showUI(__html__, { width: 320, height: 360 });

const FRAME_SIZE = { width: 1064, height: 1506 };
const IMAGE_SIZE = { width: 1629, height: 2296 };

figma.ui.onmessage = (msg) => {
  if (msg.type === "run-crop") {
    runCrop();
  }
};

function runCrop() {
  const selection = figma.currentPage.selection;

  if (selection.length === 0) {
    figma.notify("Selecciona al menos una imagen.");
    return;
  }

  const resizable = selection.filter((node) => "resize" in node);
  const skipped = selection.length - resizable.length;

  if (resizable.length === 0) {
    figma.notify("Ningún elemento seleccionado se puede redimensionar.");
    return;
  }

  const frames = resizable.map(cropNode);

  figma.currentPage.selection = frames;
  figma.viewport.scrollAndZoomIntoView(frames);

  const message = `${frames.length} imagen(es) escalada(s) y encuadrada(s) ✔`;
  figma.notify(skipped > 0 ? `${message} — ${skipped} elemento(s) ignorado(s)` : message);
}

function cropNode(node) {
  const parent = node.parent;
  const originalX = node.x;
  const originalY = node.y;

  const frame = figma.createFrame();
  frame.name = `${node.name} — Scoreplay Portrait`;
  frame.resize(FRAME_SIZE.width, FRAME_SIZE.height);
  frame.clipsContent = true;
  frame.fills = [];

  if (parent && "appendChild" in parent) {
    parent.appendChild(frame);
  }

  frame.x = originalX;
  frame.y = originalY;

  frame.appendChild(node);

  node.resize(IMAGE_SIZE.width, IMAGE_SIZE.height);
  node.x = (FRAME_SIZE.width - IMAGE_SIZE.width) / 2;
  node.y = 0;

  return frame;
}
