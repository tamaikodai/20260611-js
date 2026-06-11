const text=document.querySelector("#colorText");
const color=document.querySelector("#colorPicker");
const colorBg=()=>{
    // console.log("colorBg function on!")
    document.body.style.backgroundColor=color.value;
      text.textContent = `カラーコード：${color.value}`;
}
color.addEventListener("input",colorBg);