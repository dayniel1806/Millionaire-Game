import Particles from "react-tsparticles";

const BackgroundEffects = () => {
  return (
    <Particles
      id="tsparticles"
      style={{ position: "fixed", zIndex: -1 }}
      options={{
        fullScreen: false,
        particles: {
          number: { value: 60 },
          color: { value: ["#FFD700", "#ffffff"] },
          move: { enable: true, speed: 1 },
          size: { value: 3 },
        },
      }}
    />
  );
};

export default BackgroundEffects;