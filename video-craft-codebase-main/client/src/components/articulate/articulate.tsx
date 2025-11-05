import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import Content from "../articulate/content";
let title = "Rick Astley - Never Gonna Give You Up (Official Music Video)";


function Articulate() {

  const [inputValue, setInputValue] = useState(
    "https://www.youtube.com/embed/cEHFzvU-pzk"
  );
  // const [searchValue, setSearchValue] = useState("");

  const handleInputChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setInputValue(event.target.value);
  };
  const [searchValue, setArticulateSearchValue] = useState("");
  const [textareaHeight, setTextareaHeight] = useState("44px");

  const handleTextareaChange = (event) => {
    const { scrollHeight, clientHeight } = event.target;
    setTextareaHeight(`${Math.max(scrollHeight, clientHeight)}px`);
  };

  const handleSearchValueChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setArticulateSearchValue(event.target.value);
  };

  return (
    <>
      <div className="w-full h-full lg:mt-2 lg:m-0  flex flex-col items-center rounded-lg px-20 py-8 max-w-fit">

      <h1 className='uppercase font-jua-regular text-3xl md:text-xl pt-0 mb-4'>Articulate It</h1>


        <div className=" w-full">
          {/* <div className="overflow-hidden [&:has(textarea:focus)]:border-light [&:has(textarea:focus)]:shadow-[0_2px_6px_rgba(0,0,0,.05)] bg-dark border border-solid rounded-full w-[40%] flex items-center justify-center">
            <button onClick={setArticulateSearchValue}>
              <CiSearch className="w-10 h-10 mt-0 pt-0 pl-2 fill-light " />
            </button>
            <div className="w-full rounded-full">
            <span className="">
              <input
                type="search"
                name="cryptic-search"
                id=""
                className='bg-[#1e1e1e] bg-opacity-60 w-full h-full text-light outline-none p-4 rounded-full'
                placeholder='Paste a URL or search'
                value={inputValue ? inputValue : ''}
                onChange={handleInputChange}
              />
            </span>
          </div>
          </div> */}
          <div className="">


          <div className="flex flex-col items-center justify-center">
            
            
            <div className="w-[60%] md:w-[22rem] rounded-sm border-1">
              <div className="w-full h-full flex rounded-t-xl bg-white">
                {/* https://www.youtube.com/embed/cEHFzvU-pzk */}
                {/* <iframe
                className="aspect-video w-full  "
                src="https://www.youtube.com/embed/cEHFzvU-pzk?si=5Ln97cTN9fvHk0Vs;start=17"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              ></iframe> */}
                <iframe
                  className="aspect-video w-full rounded-t-xl"
                  src={`${inputValue}?si=PZfmJnE7FCjKe7JQ`}
                  // src={inputValue}
                  title="YouTube video player"
                ></iframe>
                {/* <iframe
                className="aspect-video w-full rounded-t-xl"
                src={`https://www.youtube-nocookie.com/embed/cEHFzvU-pzk?si=j15sfnC6O-ostCSs&amp;start=${ts}`}
                title="YouTube video player"
              ></iframe> */}
              </div>
              <div className="h-[40px] bg-background  rounded-b-xl text-white flex justify-center items-center ">
                Never Gonna Give You Up
              </div>
            </div>
            <div className="w-[50%] md:w-[80%] rounded-full p-8">
              <span className="">
                <input
                  type="search"
                  name="cryptic-search"
                  id=""
                  className="bg-[#1e1e1e] w-full h-full text-light outline-none p-4 rounded-full"
                  placeholder="Prompt in video"
                  // value={searchValue ? searchValue : ""}
                  // value=""
                  onChange={setArticulateSearchValue}
                />
              </span>
            </div>
          </div>
          </div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="pt-10 w-full pr-10 py-2">
          <div className="  w-full overflow-hidden [&:has(textarea:focus)]:border-light [&:has(textarea:focus)]:shadow-[0_2px_6px_rgba(0,0,0,.05)] flex flex-col w-full flex-grow relative  text-white rounded-2xl bg-dark border-light">
            <textarea
              id="prompt-textarea"
              tabIndex="0"
              data-id="root"
              dir="auto"
              rows="1"
              placeholder="Articulated Video..."
              className="m-0 w-full resize-none border-0 bg-transparent focus:ring-0 focus-visible:ring-0 py-3.5 pr-12 md:py-3.5 md:pr-12 max-h-full placeholder-white/50 pl-4 md:pl-6"
              style={{ height: textareaHeight, overflowY: "hidden" }}
              onChange={handleTextareaChange}
            ></textarea>
          </div>{" "}
        </div>
        <div className="border-black border-4 w-full h-[90%] mt-10 rounded-xl p-8  flex flex-col gap-6 ">
          <div><h1 className="text-3xl font-semibold underline ">{title}</h1></div>

          <Content
            title="Morning Routine: 6:00 AM"
            content="  The day begins with a gentle stir as the first rays of sunlight
              peek through the curtains of my cozy apartment in Visakhapatnam.
              With a stretch and a yawn, I reach for my camera, eager to capture
              the essence of this vibrant coastal city."
          />

          <Content
            title="Morning Routine: 6:00 AM"
            content="  The day begins with a gentle stir as the first rays of sunlight
              peek through the curtains of my cozy apartment in Visakhapatnam.
              With a stretch and a yawn, I reach for my camera, eager to capture
              the essence of this vibrant coastal city."
          />
          <Content
            title="Morning Routine: 6:00 AM"
            content="  The day begins with a gentle stir as the first rays of sunlight
              peek through the curtains of my cozy apartment in Visakhapatnam.
              With a stretch and a yawn, I reach for my camera, eager to capture
              the essence of this vibrant coastal city."
          />
          <Content
            title="Morning Routine: 6:00 AM"
            content="  The day begins with a gentle stir as the first rays of sunlight
              peek through the curtains of my cozy apartment in Visakhapatnam.
              With a stretch and a yawn, I reach for my camera, eager to capture
              the essence of this vibrant coastal city."
          />
        </div>
      </div>
    </>
  );
}
export default Articulate;