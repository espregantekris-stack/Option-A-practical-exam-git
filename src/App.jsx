import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen">

      
      <header className="h-[56px] px-4 flex items-center justify-between border-b border-[#303030]">

        
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-[3px]">
            <span className="w-5 h-[2px] bg-white" />
            <span className="w-5 h-[2px] bg-white" />
            <span className="w-5 h-[2px] bg-white" />
          </div>

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            className="h-[20px]"
          />
          <span className="text-xs text-[#aaa]">PH</span>
        </div>

        
        <div className="flex items-center w-[600px]">
          <input
            placeholder="Search"
            className="flex-1 h-[40px] bg-[#121212] border border-[#303030] rounded-l-full px-4 outline-none"
          />
          <button className="w-[64px] h-[40px] bg-[#222] border border-[#303030] rounded-r-full flex items-center justify-center">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/search.png" className="h-5" />
          </button>
        </div>

        
        <div className="flex items-center gap-4">
          <img src="https://img.icons8.com/ios-glyphs/30/ffffff/plus.png" />
          <img src="https://img.icons8.com/ios-glyphs/30/ffffff/bell.png" />
          <img
            src="https://i.pravatar.cc/40"
            className="w-8 h-8 rounded-full"
          />
        </div>
      </header>

     
      <main className="flex gap-6 px-6 py-6">

       
        <div className="flex-1">

         
        <div className="w-full aspect-video rounded-xl overflow-hidden">
           <img
             src="https://i.ytimg.com/vi/yEN9Flold2Q/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLC1usVJ5RphCxYluH9hUpV4vzuZHQ"
             className="w-full h-full object-cover"
  />
         </div>


          
          <h1 className="text-xl font-bold mt-4">
            RDC Fights/Jumping Compilation (2023 Update)
          </h1>

       
          <div className="flex justify-between mt-3">

           
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/48"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold">RDC Live</p>
                <p className="text-xs text-[#aaa]">216K subscribers</p>
              </div>
              <button className="ml-4 bg-white text-black px-4 py-2 rounded-full font-semibold">
                Subscribe
              </button>
            </div>

            
            <div className="flex gap-2">
   {[
    ["thumbs-up", "Like"],  
    ["thumbs-down", "Dislike"],
    ["share", "Share"],
    ["download", "Download"],
    ["cut", "Clip"],
  ].map(([icon, label]) => (
    <button
      key={label}
      className="flex items-center gap-2 bg-[#222] px-4 py-2 rounded-full"
    >
      <img
        src={`https://img.icons8.com/ios-filled/50/ffffff/${icon}.png`}
        className="h-4"
      />
      {label}
    </button>
  ))}
</div>
          </div>

        
          <div className="bg-[#222] rounded-xl p-4 mt-4 text-sm">
            <p className="font-semibold">7M views · 5 months ago</p>
            <p className="mt-2 text-[#ddd]">
    Catch RDCWorld1 and tune in to their streams. 

https://www.twitch.tv/rdcgaming

   / @rdclive1  

   / @rdcworldgaming  

#rdcworld #rdcworld1 #rdcgaming #rdc
            </p>
          </div>

         
          <div className="mt-6">
            <h2 className="font-semibold mb-4">434 Comments</h2>

            <div className="flex gap-3">
              <img
                src="https://i.pravatar.cc/40?img=5"
                className="w-8 h-8 rounded-full"
              />
              <input
                placeholder="Add a comment..."
                className="flex-1 bg-transparent border-b border-[#444] outline-none"
              />
            </div>
          </div>
        </div>

                 <aside className="w-[400px] flex flex-col gap-3">
           
           <div className="flex items-center gap-2 mb-3 overflow-hidden">

    <button className="px-3 py-1.5 rounded-lg bg-white text-black text-sm font-medium">
      All
    </button>

    <button className="px-3 py-1.5 rounded-lg bg-[#222] text-white text-sm whitespace-nowrap">
      From your search
    </button>

    <button className="px-3 py-1.5 rounded-lg bg-[#222] text-white text-sm whitespace-nowrap">
      From RDC Live 
    </button>

    <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#222]">
      <img
        src="https://img.icons8.com/ios-filled/50/ffffff/chevron-right.png"
        className="h-4"
      />
    </button>

  </div>

   <div className="flex flex-col gap-3"></div>
  {[
    {
      thumb: "https://i.ytimg.com/vi/6jWCu2kAQtk/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDdzePr8tlrhGZVSwlsagjChpLgBA",
      title:
        "I Finally Played Invoker for the First Time... Blind? - Challenger League Player vs Dota 2",
      meta: "Dota Cinema · 812K views · 2 months ago",
    },
    {
      thumb: "https://i.ytimg.com/vi/_Csx7wEibdM/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDiZwKC2KkZW76uZ3WQhZLwZDttNQ",
      title: "RDC Racist/Cancelled Desmond Compilation",
      meta: "RDC Live · 1.2M views · 1 year ago",
    },
    {
      thumb: "https://i.ytimg.com/vi/z5SjLas4nyQ/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLA4ZI1ai6JvZ-wDWh-w38YBvyxE8Q",
      title: "RDC Dylan Is Never Beating The Fake Indian Allegations",
      meta: "RDC World · 689K views · 6 months ago",
    },
    {
      thumb: "https://i.ytimg.com/vi/iLbdCVamFOs/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDt2PWQVeKX1x2N_W_0j9I2B4a3Fg",
      title: "ABUSING THE NEW HOMEGUARD TO GET FREE LP",
      meta: "SoloRenektonOnly · 402K views · 3 weeks ago",
    },
    {
      thumb: "https://i.ytimg.com/vi/Fvr9DlE3qt0/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAw0wdJEnMnf-37__CiTsCNtCuAog",
      title: "Magic in Dark Souls is disgustingly broken",
      meta: "ymfah · 3.4M views · 2 years ago",
    },
    {
      thumb: "https://i.ytimg.com/vi/Rg8Yw9DGIUo/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCJWusNtE7f8i-Im4ciyYKMTtcG0Q",
      title: "Can You Beat DARK SOULS 1 With Only Miracles?",
      meta: "The Backlogs · 1.8M views · 1 year ago",
    },
     {
      thumb: "https://i.ytimg.com/vi/WxyODaGtIyQ/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCr0UCY-L34wqxQuZtAi8M0mAym7",
      title: "Our First Game at Dukes",
      meta: "The Backlogs · 1.8M views · 1 year ago",
    },
  ].map((video, i) => (
    <div key={i} className="flex gap-3">

      
      <img
        src={video.thumb}
        className="w-[168px] h-[94px] rounded-lg object-cover flex-shrink-0"
      />

      
      <div className="flex flex-col">
        <p className="font-semibold text-sm leading-tight line-clamp-2">
          {video.title}
        </p>
        <p className="text-xs text-[#aaa] mt-1">
          {video.meta}
        </p>
      </div>

    </div>
  ))}
</aside>
        
      </main>
    </div>
  );
}
