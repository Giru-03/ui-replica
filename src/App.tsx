import TabsWidget from './components/TabsWidget';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <div className="bg-zinc-900 text-white min-h-screen px-2 sm:px-4 md:px-6 py-4 sm:py-8 md:py-12">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="hidden lg:block lg:col-span-1 bg-[#616161]/82 border border-[#96BEE7] rounded-[27px] min-h-[300px] md:min-h-[600px] shadow-lg"></div>

        <div className="lg:col-span-1 flex flex-col gap-3">
          <TabsWidget />

          <div className="mt-1 w-[80%] mx-auto h-[3px] rounded-[2.45933px] shadow-[0_4px_4px_rgba(0,0,0,0.33)] backdrop-blur-[4.91866px] bg-[linear-gradient(0deg,rgba(255,255,255,0.05),rgba(255,255,255,0.05)),linear-gradient(180deg,rgba(40,40,40,0.1)_0%,rgba(248,248,248,0.1)_100%)]"></div>

          <GalleryWidget />

          <div className="mt-1 w-[80%] mx-auto h-[3px] rounded-[2.45933px] shadow-[0_4px_4px_rgba(0,0,0,0.33)] backdrop-blur-[4.91866px] bg-[linear-gradient(0deg,rgba(255,255,255,0.05),rgba(255,255,255,0.05)),linear-gradient(180deg,rgba(40,40,40,0.1)_0%,rgba(248,248,248,0.1)_100%)]"></div>
        </div>
      </div>
    </div>
  );
}

export default App;