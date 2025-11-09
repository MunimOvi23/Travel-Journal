import React from "react";

const Entry = (props) => {
  return (
    <div className="extra">
      <div className="card card-side bg-base-100 shadow-sm mx-2 p-4 gap-4">
        <figure className="rounded-xl flex-shrink-0">
          <img
            className="h-[268px] w-[265px] object-cover rounded-xl shadow-md"
            src={props.data.img.src}
            alt={props.data.img.alt}
          />
        </figure>
        <div className="pad-1">
          <div className="flex items-center pad-1 gap-1">
            <img
              className="w-2 h-2.5"
              src="/public/Fill 219.png"
              alt="mountain-japan"
            />
            <div className="flex gap-1">
              <div>
                <span className="font-[Inter] font-normal tracking-[10.24px] text-[#2B283A]">
                  {props.data.country}
                </span>
              </div>
              <div>
                <span className="font-[Inter] font-normal text-[#918E9B]">
                  <a
                    href={props.data.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Google Maps
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="pad-2">
            <h1 className="font-[Inter] font-bold text-[#2B283A] w-[326px] h-[30px] text-2xl">
              {props.data.title}
            </h1>

            <p className="font-[Inter] font-bold text-[#2B283A] pad-1">
              {props.data.dates}
            </p>

            <p className="font-[Inter] text-[#2B283A] pad-2">
              {props.data.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Entry;
