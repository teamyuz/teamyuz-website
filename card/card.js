document.querySelector('nav button').addEventListener('click', function () {
  document.querySelector('dialog').showModal();
});
document.querySelector('.next').addEventListener('click', function () {
  let b=this.parentElement.classList.toggle('blue');this.firstChild.data=b?'02 / 02　':'01 / 02　';
});
