// An image imported with "?photo" (see vite.config.js), in the size that fits.
// `sizes` is the width it takes on the page, as in the HTML attribute.
function Photo({ img, sizes, ...props }) {
  return <img src={img.src} srcSet={img.srcset} sizes={sizes} width={img.w} height={img.h} {...props} />;
}

export default Photo;
