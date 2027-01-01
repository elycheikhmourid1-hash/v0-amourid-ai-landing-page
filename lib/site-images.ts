export const siteImages = {
  robot: {
    src: "/images/robot-telecom-desert.webp",
    fallback: "/images/robot-telecom-desert.jpg",
    alt: "A humanoid robot beside a telecom tower and satellite dish in a desert at night",
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABkAAEBAQEBAAAAAAAAAAAAAAADAgUEBwEBAQEAAAAAAAAAAAAAAAAAAgQDEAACAgEFAAMBAAAAAAAAAAAAAQIRIRJRA0ExcWGxMhEBAQACAwEAAAAAAAAAAAAAAAECERJRkSH/wAARCAASACADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDwSmNp8rseKewvHj1XkomgvIvHxRrVNtRXS/qX0tvkzpK26wjQlO2sPAbmtl+Gt0yky+2+dOWIwMRSVVVWGWQIH//Z",
    width: 1280,
    height: 720,
  },
  control: {
    src: "/images/control-room.webp",
    fallback: "/images/control-room.jpg",
    alt: "A control room with a wall of maps and a single operator chair",
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABxAAADAQEBAAAAAAAAAAAAAAADBAEAAgcBAQADAQAAAAAAAAAAAAAAAAEAAgQDEAABBAAEBQUBAAAAAAAAAAABABExAnEhkRLBctEDUaFC8IFBYREAAgEDBQEAAAAAAAAAAAAAAAEhAjGBQhFBoRJR/8AAEQgAEgAgAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8UqwOZIDyMNUXu12kZyD46Jewerv7m9ETuVY1ck6Qtys4yD9JqX2BFXdD27tCm2GbW1CTYlz4/nxlVxwFO7D0gc3BS5zH2rSBzcFzeVNJ0d1g5EFapnBQQVq/uCPgUXR/9k=",
    width: 1280,
    height: 720,
  },
  phone: {
    src: "/images/support-bot-phone.webp",
    fallback: "/images/support-bot-phone.jpg",
    alt: "A phone on a dark table showing a customer support chat",
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABtAAEBAQEBAAAAAAAAAAAAAAADBAUBBwEBAQEBAQAAAAAAAAAAAAAAAwQCAQUQAAIBBAEEAgMBAAAAAAAAAAIBETEAIQNBUWESMiKxBKETgREAAgICAwEBAAAAAAAAAAAAAQIAETFBUSFh8AP/wAARCAAYACADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDzf8lAbnWhAVxLbeKpl16cXm+YDsknh6oonmlHbbv5uDERGaiuyrY6x1H7oYomi+TfZOVbqhY1Ylv6t2cc9bjgQE9CFeqXljLpzz2XF6b2hs3GRCOH6NuHhLEOqreQegtJNoT1i4UslP0n+r6I+4ok88inP+1V8KsoK+zzQyuQwOAR9qQKGJS8qlxxHE9rZUdnZ8Sk6nWRvp93dr2MC8k4dwOtsuL3ZuAQKxP/2Q==",
    width: 1152,
    height: 864,
  },
  sahel: {
    src: "/images/sahel-intel.webp",
    fallback: "/images/sahel-intel.jpg",
    alt: "Night view of Earth with a glowing network over West Africa",
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABvAAADAQEBAAAAAAAAAAAAAAABAgQFBwYBAQEBAQAAAAAAAAAAAAAAAAIBAAQQAAIBAgIIBwEAAAAAAAAAAAIBAAMRYQSBkVEyMQUhErHBoSLx0RRxEQACAwEBAQAAAAAAAAAAAAAAAUERAjGxYf/AABEIABIAIAMBIgACEQADEQD/2gAMAwEAAhEDEQA/AOJjl294kOHF6lNQMpR6dxm/52rxcyRquXowt7vnynWmlFh7NG2uX5UkrVao32iiXo1J6nKDtelUCphulqLjobkP6Nl/qOsyWGiHTLn76eeGGAYYQjKMoqjTEP/Z",
    width: 1280,
    height: 720,
  },
} as const

export type SiteImageKey = keyof typeof siteImages
