import Header from "../Components/Header";
import PromotionBanner from "../Components/PromotionBanner";
import RecommendedMovies from "../Components/RecommendedMovies/RecommendedMovies";
import TheBestOfLiveEvents from "../Components/LiveEvents";
import Premiere from "../Components/Premiere";
import UserAuth from "../Components/UserAuth";
import { useSelector } from "react-redux";

function HomePage() {
  let authPage = null;
  let signInToggle = useSelector((state) => {
    return state["signIn"].toggle;
  });
  if (signInToggle) {
    authPage = <UserAuth />;
  }

  console.log(authPage, signInToggle);

  return (
    <>
      {authPage}
      <Header />
      <PromotionBanner />
      <RecommendedMovies />
      <TheBestOfLiveEvents />
      <Premiere />
    </>
  );
}

export default HomePage;
