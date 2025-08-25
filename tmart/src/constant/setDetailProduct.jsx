
export const setDetailProduct = (e,data,dispath,showDetail) => {
  const category = e.target.parentNode.parentNode;
  const categoryName =
    category.className.split(" ")[1].charAt(0).toUpperCase() +
    category.className.split(" ")[1].slice(1);
  const productName = category.querySelector(".name").textContent;
  const id = e.target.parentNode.parentNode.id;
  const attributeProduct = data.find((item) => {
    return +item.id === +id;
  });

  dispath(showDetail(categoryName, productName, attributeProduct));
};
