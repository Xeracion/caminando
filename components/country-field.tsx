"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { findNationality, NATIONALITIES, nationalityName, suggestNationalities } from "@/lib/nationalities";

/** The country, typed: the list narrows from the first letter. Without JavaScript it is a plain text field. */
export function CountryField({ value, className }: { value?: string; className: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [text, setText] = useState(value ? nationalityName(value) : "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  /** Off when the list is opened with a country already in: then it offers all of them, to change it. */
  const [typing, setTyping] = useState(false);

  const chosen = findNationality(text);
  const options = suggestNationalities(typing ? text : "");

  useEffect(() => {
    input.current?.setCustomValidity(text && !chosen ? "Elige tu país de la lista" : "");
  }, [text, chosen]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function choose(name: string) {
    setText(name);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      if (!open) setOpen(true);
      else if (options.length > 0) setActive((active + step + options.length) % options.length);
    } else if (event.key === "Enter" && open && options[active]) {
      event.preventDefault();
      choose(options[active].name);
    } else if (event.key === "Escape") setOpen(false);
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm text-ink-muted">
        Soy de
      </label>
      <input
        ref={input}
        id={id}
        name="nacionalidad"
        required
        value={text}
        placeholder="Escribe tu país"
        autoComplete="off"
        spellCheck={false}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && options[active] ? `${id}-${options[active].code}` : undefined}
        onChange={(event) => {
          setText(event.target.value);
          setTyping(true);
          setActive(0);
          // Written whole there is nothing left to suggest, and the list would cover the next question.
          setOpen(!findNationality(event.target.value));
        }}
        onFocus={(event) => event.target.select()}
        onClick={() => {
          setTyping(!chosen && text !== "");
          setActive(Math.max(0, chosen ? NATIONALITIES.indexOf(chosen) : 0));
          setOpen(true);
        }}
        onBlur={() => {
          setOpen(false);
          if (chosen) setText(chosen.name);
          else if (typing && text && options.length === 1) setText(options[0].name);
        }}
        onKeyDown={handleKeyDown}
        className="mt-0.5 w-full bg-transparent text-lg font-semibold outline-none! placeholder:font-semibold placeholder:text-ink"
      />
      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-label="Países"
        hidden={!open || options.length === 0}
        className="absolute inset-x-0 top-full z-30 mt-1 max-h-72 overflow-y-auto rounded-2xl border border-line-strong bg-paper py-2 shadow-lg"
      >
        {options.map((n, i) => (
          <li
            key={n.code}
            id={`${id}-${n.code}`}
            role="option"
            aria-selected={i === active}
            // Keeps the focus in the field until the click arrives.
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(i)}
            onClick={() => {
              choose(n.name);
              // Puts the phone keyboard away.
              input.current?.blur();
            }}
            className={`cursor-pointer px-5 py-2.5 text-lg ${i === active ? "bg-surface-2 font-semibold" : ""}`}
          >
            {n.name}
          </li>
        ))}
      </ul>
      {open && options.length === 0 ? (
        <p role="status" className="absolute inset-x-0 top-full z-30 mt-1 rounded-2xl border border-line-strong bg-paper px-5 py-3 shadow-lg">
          No encuentro ese país. Trabajo con los de Latinoamérica.
        </p>
      ) : null}
    </div>
  );
}
