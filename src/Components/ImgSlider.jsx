import ReactSlick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moviesData from "../disneyPlusMoviesData.json";
import sliderimg from "../img/slider-badging.jpg";
import sliderscale from "../img/slider-scale.jpg";
import sliderbadag from "../img/slider-badag.jpg";
import slider1 from "../img/slider-scales.jpg";


const Slider = ReactSlick.default || ReactSlick;


const ImgSlider = () => {
  const settings = {

    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <Slider {...settings}>
      <div>
        <a href="/">
          <img
            src={sliderimg}
            alt="Disney Plus"
            style={{ width: "100%", display: "block" }}
          />
        </a>
      </div>

      <div>
        <a href="/">
          <img
            src={sliderscale}
            alt="Disney Plus"
            style={{ width: "100%", display: "block" }}
          />
        </a>
      </div>

      <div>
        <a href="/">
          <img
            src={sliderbadag}
            alt="Disney Plus"
            style={{ width: "100%", display: "block" }}
          />
        </a>
      </div>

      <div>
        <a href="/">
          <img
            src={slider1}
            alt="Disney Plus"
            style={{ width: "100%", display: "block" }}
          />
        </a>
      </div>
    </Slider>
  );
};



export default ImgSlider;