
// ハンバーガーメニューの関数。DOM要素を取得してクリックイベントを設定し、クラスの付け替えを行っています。
const toggleNavMenu = () => {
    const navBtn = document.getElementById('nav-btn');
    const bodyElm = document.querySelector('body');
    navBtn.addEventListener('click', () => {
        bodyElm.classList.toggle('open');
    });

    const navElm = document.querySelector('nav');
    navElm.addEventListener('click', (event) => {
        console.log(event.target.href);
        if (event.target.href) {
            bodyElm.classList.remove('open');
        }
    });
}

toggleNavMenu();


// headerにスクロールイベントを設定。1pxでもスクロールしたら影を付けるクラスを追加しています。
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }
});