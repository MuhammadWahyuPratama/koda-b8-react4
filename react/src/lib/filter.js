/**
 * Melakukan filtering data user berdasarkan nama.
 *
 * @param {Array<Object>} data - Data user.
 * @param {string} keyword - Kata kunci pencarian.
 * @returns {Array<Object>} Hasil data yang sesuai keyword.
 */
function filter(data, keyword) {
  const result = [];

  for (let i = 0; i < data.length; i++) {
    const user = data[i];

    if (
      user.name.toLowerCase().includes(keyword.toLowerCase())
    ) {
      result.push(user);
    }
  }

  return result;
}

export default filter;