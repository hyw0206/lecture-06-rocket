import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { Link } from "react-router";

export type RocketListType = {
  id: string;
  flickr_images: string[];
  name: string;
  active: boolean;
  first_flight: string;
};

export default function Home() {
  const [loading, setLoading] = useState<boolean>(true);
  const [rockets, setRockets] = useState<RocketListType[] | null>(null);

  useEffect(() => {
    fetch("https://api.spacexdata.com/v4/rockets")
      .then(res => res.json())
      .then(data => {
        setRockets(data);
        setLoading(false);
      });
  }, []);
  useEffect(() => {
    console.log(rockets);
  }, [rockets]);
  if (loading) return <div>로딩중</div>;

  if (!rockets) return <div>데이터가 비어있습니다.</div>;

  return (
    <div className={styles.container}>
      {rockets.map(rocket => (
        <Link key={rocket.id} className={styles.rocket} to={`/${rocket.id}`}>
          <img src={rocket.flickr_images[0]} alt={rocket.name} className={styles.rocketImage} />
          <h2 className={styles.rocketTitle}>{rocket.name}</h2>
          <h3 className={styles.rocketFlight}>첫 발사일 : {rocket.first_flight}</h3>
          <h3 className={rocket.active ? styles.active : styles.inactive}>
            {rocket.active ? "active" : "inactive"} NOW
          </h3>
        </Link>
      ))}
    </div>
  );
}
