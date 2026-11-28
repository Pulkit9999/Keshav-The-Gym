import Image from "next/image";
const SplashScreen = () => {
  return (
    <>
     {/* Desktop Splash Screen */}
    <Image
      src="/images/SplashScreenDesktop.png"
      alt="Keshav The Gym"
      fill
      loading="eager"
      sizes="100vw"
      className="hidden md:block object-cover"
    />

     {/* Mobile Splash Screen */}
      <Image
        src="/images/SplashScreenMobile.png"
        alt="Keshav The Gym"
        fill
        sizes="50vw"
        className="block md:hidden object-cover"
        loading="eager"
      />

    </>
  );
};

export default SplashScreen;
