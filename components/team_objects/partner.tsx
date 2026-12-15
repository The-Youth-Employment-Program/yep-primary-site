import { TeamPartner } from "../../tina/__generated__/types";
import { useCallback, useState } from 'react'
import React from "react";

export function Partner(props: TeamPartner) {
    const [isOpen, toggleIsOpen] = useToggle();
    return(
    <>
          <div key={props?.id} className="flex flex-col mb-6 sm:mb-10 max-w-md p-6 shadow-lg rounded-lg text-salmon-red">
                <button
                    type="button"
                    onClick={toggleIsOpen}
                    aria-expanded={!isOpen}
                    aria-label={isOpen ? `Show biography for ${props?.name || "partner"}` : `Show image for ${props?.name || "partner"}`}
                    className="block w-full max-w-64 h-64 max-sm:w-96 sm:h-96 text-left"
                >
                    {props.image && isOpen && <img src={props?.image} alt={props?.name || ""} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-lg bg-gray-500" />}
                    {!props.image && props.logo && isOpen && <img src={props?.logo} alt={props?.name || ""} loading="lazy" decoding="async" className="w-full h-full object-contain rounded-lg bg-white" />}
                    {!props.logo && !props.image && isOpen && <span className="flex items-center justify-center w-full h-full rounded-lg bg-white">No Image or Logo for Partner</span>}
                    {!isOpen && <span className="block h-full overflow-hidden select-none bg-white rounded-lg">{props?.blurb}</span>}
                </button>
                <div>
                    <h2 className="text-xl max-w-64 font-semibold">{props?.name}</h2>
                    <span className="block pb-2 max-w:64 text-sm text-salmon-green">{ props?.partnerType }</span>
                </div>
            </div>        
        
    </>
    )
}

export function useToggle(initialValue = true) {
    const [value,setValue] = useState(initialValue);
    const toggle = useCallback(() => {
      setValue(v => !v);
    }, []);
    return [value,toggle];
  }
