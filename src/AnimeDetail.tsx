import "./AnimeDetail.css"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
  import { db } from "./firebase";

  import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    deleteDoc,
    doc,
  } from "firebase/firestore";
import Header from "./Header";
import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";



type Anime = {
  title_japanese: string;
  images: string;
  trailer: {
    youtube_id: string;
    url: string;
    embed_url: string;
  };
  synopsis: string;
};

const AnimeDetail = () => {
  const { animeID } = useParams();
  const [Animedetail, setAnime] = useState<Anime | null>(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<any[]>([]);
  const [search, setSearch] = useState("");


  // animeIDが変わるたび内容を更新
  const fetchAnimeDetail = async () => {
    const response = await fetch(`https://api.jikan.moe/v4/anime/${animeID}`);

    const result = await response.json();
    console.log(result);

    const anime = result.data;

    setAnime({
      title_japanese: anime.title_japanese,
      images: anime.images.jpg.image_url,
      trailer: anime.trailer.embed_url,
      synopsis: anime.synopsis,
    });
  };

  useEffect(() => {
    fetchAnimeDetail();
  }, [animeID]);

    // user setting
    const [user, setUser] = useState<User | null>(null);
  
    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
  
      return unsubscribe;
    }, []);
 
  const addComment = async () => {
     // 空コメント削除
    if (!comment.trim()) return;
  // Firestoreにコメント保存
    await addDoc(collection(db, "comments"), {
      animeId: animeID,
      text: comment,

      userId: user?.uid,
      userName: user?.displayName,
      userImage: user?.photoURL,
      createdAt: Date.now(),
    })
    // text areaを空にする
    setComment("");

    // 該当アニメのコメントのみ取得
    const q = query(
      collection(db, "comments"),
      where("animeId", "==", animeID)
    );

  //  firebaseから帰ってきたデータ
    const snapshot = await getDocs(q);
  // 普通の配列へ再変換
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
    // comment states 更新
    setComments(data);
   }
    // 削除関数の追加
    const deleteComment = async (id: string) => {
      await deleteDoc(doc(db, "comments", id));

      setComments(comments.filter((c) => c.id !== id));
    };

  useEffect(() => {
    const fetchComments = async () => {
      const q = query(
        collection(db, "comments"),
        where("animeId", "==", animeID)
      );


      const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => doc.data());

        setComments(data);
      };
      fetchComments();
    }, [animeID]);
    

  return (
    <>
    <Header
      search={search}
      setSearch={setSearch}
     />
    <div>
      <h2 className="detail-title">{Animedetail?.title_japanese}</h2>
      <button className="sub-title">★</button>
      <img src={Animedetail?.images} />
      {Animedetail?.trailer && (
        <iframe
          width="560"
          height="315"
          src={Animedetail.trailer.embed_url}
          allowFullScreen
        />
      )}
      <p>{Animedetail?.synopsis}</p>

      <div className="comment-section">
        <h2>Other Comment</h2>
       <div className="comment-input">
        <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}/>

        <button onClick={addComment}>投稿
        </button>
       </div>

       <div className="comment-list">
        {comments.map((c, index) => (
            <div key={index} className="comment-card">
              <img src={c.userImage}/>
              <p>{c.text}</p>
              <h4>{c.username}</h4>

              <button onClick={() => deleteComment(c.id)}>
                投稿の削除
              </button>
            </div>
          ))}
       </div>
    </div>
  </div>
  </>
  )}

export default AnimeDetail;

// animeにインデックスがあるからそれを指定して抜き出しが必要？？
