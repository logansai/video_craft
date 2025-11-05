import yt from "../../public/assets/img/yt-logo.png";

function Clipit() {
  return (
    <>
      <div className="mt-8 bg-ui rounded-lg border-white px-6 py-8 flex-col">
        <div className="bg-inside w-full rounded-lg h-[259px]">
          Video will play
        </div>
        <div className="  mt-4 flex justify-evenly gap-1 w-[80%] px-2 m-auto bg-inside  rounded-full text-xl">
          <div className="flex justify-center">Timestamps</div>{" "}
          <div className="flex justify-center">01:03 - 01:00</div>
        </div>
        <div className="justify-center flex px-2  m-auto mt-4 w-[22%] bg-inside rounded-full">
          Clip It
        </div>
        <div className=" bg-inside w-full rounded-lg mt-4">
          <div className="flex gap-4 mx-2  ">
            <div className="bg-background text-white mt-2  rounded-full justify-center flex ">
              <img src={yt} alt="yt-logo" width={"40"} />
            </div>
            <div className="bg-background text-white mt-2 rounded-xl justify-center  flex grow  px-2 py-2 ">
              Edit It
            </div>
            <div className="bg-background text-white mt-2 rounded-xl justify-center flex px-2 grow py-2">
              Download
            </div>
            <div className="bg-background text-white mt-2 rounded-xl justify-center flex grow px-2 py-2">
              Share
            </div>
          </div>
          <div className="flex-col m-auto w-[200px] gap-2  pb-4">
            <div className=" flex justify-center text-3xl  bold mt-5">
              Transcript
            </div>
            <div className="flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
            <div className="  flex justify-center  mt-2">
              Intro - <a href="#">00:20</a>{" "}
            </div>{" "}
          </div>
        </div>
      </div>
    </>
  );
}
export default Clipit;
