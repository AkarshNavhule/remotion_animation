import { Composition, registerRoot } from 'remotion';
import { InstaReel } from './InstaReel';
import { NothingReel } from './NothingReel';
import { MyComp } from './MyComp';

const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="InstaReel"
        component={InstaReel}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NothingReel"
        component={NothingReel}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MyComp"
        component={MyComp}
        durationInFrames={570}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
