import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./App.css";
import Header from "./Header.tsx";

type Anime = {
  mal_id: number;
  rank: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  title_japanese: string;
};




function App() {
  const [Anime, Animelist] = useState<Anime[]>([]);
  const [InputValue, SetValue] = useState("");
  const pickupIDs = [40571, 9253, 6347, 889, 84];
  const [pickAnime, SetpickAnime] = useState<Anime[]>([]);

  // Pick UpAPI取得
  const fetchpickupAnime = async () => {
   const results = await Promise.all(
    pickupIDs.map(async (id) => {
      const res = await fetch(
      `https://api.jikan.moe/v4/anime/${id}`
    );

   const data = await res.json();;
   return data.data;
    })
  );
  SetpickAnime(results);
};

useEffect(() => {
  fetchpickupAnime();
},[]);

// PICKUP回転
const [currentIndex, setCurrentIndex] = useState(0);

// 自動切換え
useEffect(() => {
  const timer = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % pickAnime.length);
  }, 3000);
  return () => clearInterval(timer);
 },[pickAnime]);



  // 今期のアニメ取得
  const fetchanimeList = async () => {
    let url = "";
    if (InputValue) {
      url = `https://api.jikan.moe/v4/anime?q=${InputValue}&limit=20`;
    } else {
      url = "https://api.jikan.moe/v4/seasons/now";
    }

    const response = await fetch(url);
    const data = (await response.json());
    console.log(data);

    // data.dataが配列でなければエラー回避
    if (!Array.isArray(data.data)) {
      console.error("Unexpected API response", data);
      Animelist([]);
      return;
    }


    //  ここ追加（重複削除）`
    const uniqueAnime = data.data.filter((anime: Anime) => anime && anime.mal_id)
    // filterするとき3つの引数が存在する(要素、index、配列全体)
    .filter(
      (anime: Anime, index: number, self: Anime[]) =>  
        index === self.findIndex((a: Anime) => a.mal_id === anime.mal_id),
    );
    Animelist(uniqueAnime);
  };

  useEffect(() => {
    fetchanimeList();
  }, []);

  return (
    <>
      {/* 検索ボックス作成 */}
      <Header
        search={InputValue}
        setSearch={SetValue}
      />
      
    <div className="pickup-turn">
      {pickAnime.map((anime, index) => {
        let position = index - currentIndex;

        if (position < -2) position += pickAnime.length;
        if (position > 2) position -= pickAnime.length;


        return (
          <Link
          key={anime.mal_id}
          to={`/detail/${anime.mal_id}`}
          className={`pickup-card pos-${position}`}
          >
            <img src={anime.images.jpg.large_image_url} />
          </Link>
        )
      })}
    </div>




      {/* トップページ読み込み&詳細ページリンク */}
      <p className="font">Current Anime</p>
      <div className="slider">
        <main className="grid">


          {/* ...Animeで配列の要素を結合している */}
          {[...Anime, ...Anime].map((anime, index) => {
            if(!anime) return null;
            return (
              <Link
                to={`/detail/${anime.mal_id}`}
                key={`${anime.mal_id}-${index}`}
                className="card"
              >
                <img src={anime.images.jpg.image_url} />
                <div className="overlay"></div>
                <p className="card-title">{anime.title_japanese}</p>
              </Link>
            );
          })}
        </main>
      </div>
    </>
  );
}

export default App;

// キーワードが変わるごとじゃなく、検索が押されてからレンダリング
// 表示件数を10件にして、それ以降はリーロードするようにする

// 表示件数を10件にして、それ以降はリーロードするようにする
