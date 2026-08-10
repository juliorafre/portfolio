import type { Metadata } from "next";
import { getReadingBooks } from "../blog/actions";
import HomeAboutPreview from "./home-about-preview";

export const metadata: Metadata = {
  title: "Home + About (preview)",
  description: "Prototype merging the Home and About pages into one surface.",
  robots: { index: false, follow: false },
};

export default async function HomeV2Page() {
  const listOfBooks = await getReadingBooks();
  const bookReading = listOfBooks[0];

  return <HomeAboutPreview book={bookReading} />;
}
