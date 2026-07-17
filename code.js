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

  const resizable = selection.filter((node) => "rescale" in node || "resize" in node);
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
  const originalAbsX = node.absoluteTransform[0][2];
  const originalAbsY = node.absoluteTransform[1][2];

  // rescale (not resize) so any children — e.g. a larger raw image already
  // cropped inside this node — grow proportionally instead of staying put
  // while just the container box grows around them.
  const scaleFactor = IMAGE_SIZE.width / node.width;
  if ("rescale" in node) {
    node.rescale(scaleFactor);
  } else {
    node.resize(node.width * scaleFactor, node.height * scaleFactor);
  }

  const frame = figma.createFrame();
  frame.name = `${node.name} — Scoreplay Portrait`;
  frame.resize(FRAME_SIZE.width, FRAME_SIZE.height);
  frame.clipsContent = true;
  frame.fills = [];

  figma.currentPage.appendChild(frame);
  frame.x = originalAbsX;
  frame.y = originalAbsY;

  frame.appendChild(node);

  node.x = (FRAME_SIZE.width - node.width) / 2;
  node.y = 0;

  return frame;
}
