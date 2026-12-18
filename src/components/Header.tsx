import Image from 'next/image';

const Header = () => {
    const date = new Date().toLocaleDateString(
        "bn-BD", {
            dateStyle: "full"
        })
    console.log(date);

    return (
        <header className="relative mx-auto max-w-7xl px-4 py-4">
      <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-2">
        <Image
          src="/logo.webp"
          alt="B&W News"
          width={40}
          height={40}
          priority
        />
        <div className="flex flex-col items-center sm:items-start">
          <span className="text-2xl font-bold text-red-700">
            B&W News
          </span>
          <span className="text-xs text-neutral-500">{date}</span>
        </div>
      </div>
    </header>
        
    );
};

export default Header;