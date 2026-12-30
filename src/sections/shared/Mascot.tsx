import { MascotAvatar, type MascotId, type MascotProps } from '../../components/mascots';
import { usePlayback } from './playback';

/** Mascot that stops animating whenever its stage is off screen. */
export function Mascot({ id, ...props }: MascotProps & { id: MascotId }) {
    return <MascotAvatar id={id} paused={!usePlayback()} {...props} />;
}
