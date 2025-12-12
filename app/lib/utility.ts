export function scrollToElement(id: string) {
    const element = document.getElementById(id);
    const yOffset = -100; // 100px *above* the element

    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      // element.scrollIntoView({ behavior: 'smooth' });
    }
}

// export const getCookie = function (name: string) {
//   const encodedName = encodeURIComponent(name);
//   var match = document.cookie.match(new RegExp("(^| )" + encodedName + "=([^;]+)"));
//   return match && decodeURIComponent(match[2]);
// };