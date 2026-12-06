import { Link } from 'react-router'
import './CatsPage.css'

function Catspage() {
    return (
        <main className="cats-page">
            <header className="cats-page__header">
            <h1 className="cats-page__title">猫図鑑🐈‍⬛</h1>
            <p>世界中の猫を紹介します。</p>
            </header>

            <article className="breed-card">
                <img
                 className="breed-card__image"
                 src="/assets/img/cats/cat-01.jpg"
                 alt="名前のマヌル(manul)はモンゴル語に由来。"
                 />

                <div className="breed-card__body">
                    <p className="breed-card__label">現存する世界最古の猫</p>
                    <h2>マヌルネコ</h2>
                </div>
            </article>
            <Link to="/">戻る</Link>
        </main>
    )
}

// <Link to="/">：Aboutページへ移動するリンク
// import './CatsPage.css'：このページ用のCSSを読み込む
// className：CSSからこの要素を見つけるための名前。Reactでは`class`ではなく`className`と書く
// <header>：ページの見出し部分
// <article>：それだけで一つの内容として読めるまとまり。今回は猫1種類分
// <img>：画像を表示する要素
// src：画像ファイルの場所
// alt：画像が表示されない場合や読み上げ機能のための説明

export default Catspage