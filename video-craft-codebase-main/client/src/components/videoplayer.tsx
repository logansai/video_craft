import React from "react";
import YouTube, { YouTubeProps } from "react-youtube";

const opts: YouTubeProps["opts"] = {
  height: "269",
  width: "429",
};
interface Props {
  videoid: string;
}
const Videoplayer: React.FC<Props> = ({ videoid }) => {
  return <YouTube videoId={videoid} opts={opts} />;
};

export default Videoplayer;
