import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import styles from "./Detail.module.css";
import type { RocketListType } from "./Home.tsx";

type RocketType = RocketListType & {
  description: string;
  wikipedia: string;
  cost_per_launch: number;
};

export default function Detail() {
  const [loading, setLoading] = useState(true);
  const [rocket, setRocket] = useState<RocketType | null>(null);

  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    fetch(`https://api.spacexdata.com/v4/rockets/${id}`)
      .then(res => res.json())
      .then(json => {
        setRocket(json);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>로딩중</div>;

  if (!rocket) return <div>존재하지 않는 id입니다.</div>;

  return (
    <div className={styles.container}>
      <Link to={"/"} className={styles.backLink}>
        &larr; 목록으로 돌아가기
      </Link>
      <h1>{rocket.name}</h1>
      <h2>첫 발사일 : {rocket.first_flight}</h2>
      <h2 className={rocket.active ? styles.active : styles.inactive}>
        {rocket.active ? "active" : "inactive"} NOW
      </h2>
      <div className={styles.rocketImageWrapper}>
        {
          // Array index 번호로 접근 -> 위험하니가 arr.map을 사용하자 <-
        }
        <img src={rocket.flickr_images[0]} alt="rocket image 1" />
        <img src={rocket.flickr_images[1]} alt="rocket image 2" />
      </div>
      <p>{rocket.description}</p>
      <h3>비용 : ${rocket.cost_per_launch.toLocaleString()}</h3>
      <a href={rocket.wikipedia} target="_blank" rel="noopener noreferrer">
        이 로켓에 대한 더 많은 정보 알아보기
      </a>
    </div>
  );
}
