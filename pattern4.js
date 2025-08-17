//           * 
//         * * * 
//       * * * * * 
//     * * * * * * * 
//   * * * * * * * * * 
//     * * * * * * * 
//       * * * * * 
//         * * * 
//           * 


for (row = 1; row <= 5; row++) {
  str = "";
  for (col = row; col <= 5; col++) {
    str += "  "; 
  }
  for (col1 = 1; col1 <= row; col1++) {
    str += "* ";
  }
  for (col2 = 1; col2 < row; col2++) {
    str += "* ";
  }
  console.log(str);
}


for (row = 4; row >= 1; row--) {
  str = "";
  for (col = row; col <= 5; col++) {
    str += "  "; 
  }
  for (col1 = 1; col1 <= row; col1++) {
    str += "* ";
  }
  for (col2 = 1; col2 < row; col2++) {
    str += "* ";
  }
  console.log(str);
}
