import { TeamBoard } from "../../tina/__generated__/types";
import { useCallback, useState } from 'react'
import React from "react";

export function Board(props: TeamBoard) {
    const hasImage = Boolean(props?.image);
    const [isOpen, toggleIsOpen] = useToggle(hasImage);
    return(
    <>
        
            <div key={props?.id} className="flex flex-col max-w-md p-6 shadow-lg rounded-lg text-salmon-red">
                <button
                    type="button"
                    onClick={hasImage ? toggleIsOpen : undefined}
                    disabled={!hasImage}
                    aria-expanded={hasImage ? !isOpen : undefined}
                    aria-label={hasImage ? (isOpen ? `Show biography for ${props?.name || "board member"}` : `Show photo of ${props?.name || "board member"}`) : undefined}
                    className="block w-full h-64 sm:h-96 text-left disabled:cursor-default"
                >
                    { hasImage && isOpen && <img src={props.image} alt={props?.name ? `${props.name}, board member` : ""} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-lg dark:bg-gray-500 aspect-square" />}
                    { (!hasImage || !isOpen) && <span className="block h-full overflow-hidden select-none">{props?.blurb || "No biography available."}</span>}
                </button>
                <div>
                    <h2 className="text-xl font-semibold">{props?.name}</h2>
                    <span className="block pb-2 text-sm text-salmon-green">Board Member</span> {/* { part?.node.qualifier } */}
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
