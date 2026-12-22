---
title: "Type Durrës"
date: 2026-12-22T14:00:00Z
category: Operations
series: the-work-a-cv-leaves-out
status: published
featured: true
summary: "I had two books on the site. If you searched for Durrës, no book came up. After that we also had to follow the reader's way back to their line."
teaser: "If you typed Durrës into the site's search, the book did not come up. After that we also had to follow the way back to the line."
description: "Two books the word Durrës could not find, 713 entries that became 715, and an automated test that had measured the line too early."
deck: "The ninth essay in the series “The work a CV leaves out”: one search word, two books missing from the list, three languages, a halted release and a test that had measured the line at the wrong moment."
# The tools this essay is about (English addresses; the German and Albanian pages follow this list).
relatedTools:
  - /tools/five-whys/
  - /tools/process-lab/
checklist:
  title: "Searching with one word"
  fill: true
  items:
    - "Is the book found?"
    - "Does it work in the other language?"
    - "Can you get to the end?"
    - "When was the position of the line measured?"
# The challenges this essay answers (src/_data/challenges.json); the German and Albanian pages follow this list.
problems:
  - the-system-says
  - root-cause
# Three moves for tomorrow's shift, shown before the text.
firstMove:
  - "Search with part of the title."
  - "Open a result far from the top of the list."
  - "Go back and compare the position with the moment you opened it."
---

Type Durrës.

With this word I can show you a piece of work that was done on my site on 7 December 2026. When that work began, the site had the book “Longing for Durrës”. It had its own page in Albanian, in English and in German. If you went to the search and typed the name of the city, the book did not come up in any of the three languages.

I like this test a lot because of the word that was used. Durrës belongs to my university years, it is in the title of the book, and if you asked me where to find the book, I could take you straight to it.

The search on my site did not know how to take you there.

When someone looked at what was in the list the site searched, it turned out that both books were missing from it. “The Good Man” also had its own page, and the same fate if you searched for it by title.

From that day's work I have two numbers that I understand well even without going into how a website is built. Before the change, 1,178 pages were built in total. After both books were added to the search, 1,178 were built again.

## Where the two books went in

For each language, the list the search ran on grew from 713 to 715 entries.

For each book, what went in was the title, details about the book, the chapter titles and the names by which you might know it in the other languages. The inner pages of the books stayed outside this list. You could find a book even when all you remembered was the title of a chapter. To search for a sentence somewhere in the middle of a chapter, you had to open the book.

In the check done on the working copy, the word Durrës brought up “Mall për Durrësin” in Albanian, “Longing for Durrës” in English and “Sehnsucht nach Durrës” in German. In the English version “durres” was tried as well, the way we often write it when the ë is not close at hand on the keyboard.

I have had to count stock in a shop. Here, all the books I expected to find on my site were there. Had I done only an inventory of the pages that opened, both would have shown up.

I also needed the test done by a person who, of my whole title, has remembered only the city.

## Then press to go back

That same day changes were also made to the list of results. You could choose to see only books, only essays or another kind of writing. It became possible to carry on past the first thirty results until you reached the end.

There was one more requirement. After you opened a result and went back, you were supposed to find yourself where you had been in the list.

Two automated checks of the Albanian version failed. The release of that change was halted.

To understand what happened, it helps me to follow a line on the screen with my finger. The program running the test had measured the position of the line. Before opening it, it had scrolled the list a little further. When it went back, the site brought it to the place where it had opened the line. The program compared that with the place where it had seen the line a little earlier.

The site was right.

On 9 December the correction was merged that took the measurement at the moment the link was opened. The requirement for how close to that place you had to come back stayed just as strict. In the work on that correction, only the test changed.

From that week I am keeping two pictures of my site that I can describe without needing to show you photographs.

In the first, I found my book because I knew where I had put it. For the person who came through the search, one piece of work was missing. I had to make it possible for them to arrive from the word they knew.

In the second, the work of bringing the reader back to their own line had been done well. The test was looking for the line somewhere else.

A few essays ago I promised you I would come back to a small piece of work that is done after a page opens. Here I am, telling you about the position of a line on a screen. In the description of my site I would have written very briefly that the books can be searched in three languages. There I would have left out the work done in December to follow the reader on the way back too.

When you ask me for the book, I can send you the full address and we can leave it at that.

To see how I have worked on the site, I am leaving you just one word.

Durrës.
