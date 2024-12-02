export const getFontFamily = (baseFont, weight) => {
  switch (weight) {
    case '100':
    case 'thin':
      return `${baseFont}-Thin`;
    //   case '200':
    //   case 'extralight':
    //     return `${baseFont}-ExtraLight`;
    case '300':
    case 'light':
      return `${baseFont}-Light`;
    case '400':
    case 'regular':
      return `${baseFont}-Regular`;
    case '500':
    case 'medium':
      return `${baseFont}-Medium`;
    //   case '600':
    //   case 'semibold':
    //     return `${baseFont}-SemiBold`;
    case '700':
    case 'bold':
      return `${baseFont}-Bold`;
    //   case '800':
    //   case 'extrabold':
    //     return `${baseFont}-ExtraBold`;
    case '900':
    case 'black':
      return `${baseFont}-Black`;
    default:
      return `${baseFont}-Regular`;
  }
};
