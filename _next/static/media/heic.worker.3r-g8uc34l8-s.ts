import libheif from "libheif-js/libheif-wasm/libheif-bundle.mjs";

self.onmessage = async (e: MessageEvent<{ bytes: Uint8Array; colorSpace: PredefinedColorSpace }>) => {
  try {
    const photos = new (await libheif()).HeifDecoder().decode(e.data.bytes);
    const photo = photos.find((p) => p.is_primary()) ?? photos[0];
    // libheif hands over the numbers as they are. Without the colour space, an iPhone's reds come out dull.
    const pixels = new ImageData(photo.get_width(), photo.get_height(), { colorSpace: e.data.colorSpace });
    await new Promise<void>((done, fail) => photo.display(pixels, (ok) => (ok ? done() : fail())));
    const picture = await createImageBitmap(pixels);
    self.postMessage(picture, { transfer: [picture] });
  } catch {
    self.postMessage(null);
  }
};
