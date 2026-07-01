export default function GithubWidget() {
  return (
    <div className="md:col-span-2 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col hover:bg-white/[0.07] transition-colors">
      <h3 className="text-sm font-medium text-gray-400 mb-4">
        Github activity
      </h3>

      <div className="flex-grow w-full flex items-center justify-center overflow-hidden">
        <a
          href="https://github.com/AggelosAlexandridis"
          target="_blank"
          rel="noreferrer"
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src="https://aggelosalexandridis.com/api/top-langs?username=AggelosAlexandridis&layout=compact&theme=transparent&hide_border=true&title_color=34d399"
            alt="Aggelos's GitHub activity"
            className="w-full h-full object-contain"
          />
        </a>
      </div>
    </div>
  );
}
