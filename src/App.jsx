import React from 'react';
import { BrowserRouter, useMatch, useLocation } from 'react-router-dom';
import Header from './Header';
import LangSelect from './LangSelect';
import Slide from './Slide';
import { examples } from './examples';
import { validSlide } from './validSlide.js';
import Footer from './Footer';


/**
 * Some language names have problematic characters and thus are stored under a
 * name different from their display name. The getDisplayName function fetches the 
 * correct display name.
 */
function getDisplayName(lang) {
  const problematic = {'csharp': 'C#', 'cpp': 'C++', 'fsharp': 'F#'}
  return  Object.keys(problematic).includes(lang) ? problematic[lang] : lang;
}

/**
 * The App component is the main component. It has state for which language, if any,
 * is selected. Router is used so that the URL is updated to domain.com/chosenLanguage/slideNum,
 * and so that if someone navigates directly to domain.com/chosenLanguage/slideNum they are shown
 * the correct content.
 */
function App() {
  return <BrowserRouter><Page /></BrowserRouter>;
}

function Page() {
  const match = useMatch('/:lang/:slideNum');
  const { pathname } = useLocation();
  const { lang, slideNum } = match?.params || {};
  const selected = validSlide(examples, lang, slideNum) ? lang : null;

  return (
    <>
      <div className="main">
        <Header lang={selected} getDisplayName={getDisplayName} />
        {selected === null && pathname !== '/' && <p>Example not found. Choose a language below.</p>}
        <LangSelect lang={selected} getDisplayName={getDisplayName} />
        {selected !== null && <Slide slideNum={Number(slideNum)} selectedLang={selected} />}
      </div>
      <Footer />
    </>
  );
}

export default App;
