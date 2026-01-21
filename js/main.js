// 「画面に入ってきたら実行する」という命令のセット
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // もし要素が画面内に入ってきたら
        if (entry.isIntersecting) {
            // CSSの「fade-in」クラスを適用して動かす
            entry.target.classList.add('fade-in');
        }
    });
}, {
    threshold: 0.2 // 要素の20%が見えたら実行
});

// 「fade-in-target」というクラスがついたものをすべて監視対象にする
const targets = document.querySelectorAll('.fade-in-target');
targets.forEach((target) => {
    observer.observe(target);
});