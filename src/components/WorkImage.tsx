import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);

  const videoSrc = props.video
    ? props.video.startsWith("http") || props.video.startsWith("/") || props.video.startsWith("./")
      ? props.video
      : `./videos/${props.video}`
    : "";

  const handleMouseEnter = () => {
    if (props.video) {
      setIsVideo(true);
    }
  };

  const handleMouseLeave = () => {
    setIsVideo(false);
  };

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        target="_blank"
        data-cursor={"disable"}
      >
        {props.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        <img src={props.image} alt={props.alt} />
        {isVideo && videoSrc && (
          <video src={videoSrc} autoPlay muted playsInline loop></video>
        )}
      </a>
    </div>
  );
};

export default WorkImage;
