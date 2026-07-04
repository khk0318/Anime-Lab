import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "./Header";
import "./SearchPage.css";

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

function SearchPage() {
  const { keyword } = useParams();
  const [Result, SetResult] = useState<Anime[]>([]);
  const [search, SetSearch] = useState("");

  useEffect(() => {
    const fetchAnime = async () => {
      const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${keyword}&limit=20`,
      );
      const data = await response.json();
      SetResult(data.data);
    };
    fetchAnime();
  }, [keyword]);

  return (
    <div>
      {/* 検索ボックス作成 */}
      <Header search={search} setSearch={SetSearch} />

      <h2 className="search-title">{keyword}を含んだ検索結果</h2>
      <div className="search-result">
        {Result?.map((result) => (
          <Link
            key={result.mal_id}
            to={`/detail/${result.mal_id}`}
            className="result-card"
          >
            <img className="result-image" src={result.images.jpg.image_url} />
          </Link>
        ))}
      </div>
    </div>
  );
}
export default SearchPage;
