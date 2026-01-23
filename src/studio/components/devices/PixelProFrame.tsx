import React from 'react';
import { GenericPhoneFrame } from './GenericPhoneFrame';

export const PixelProFrame = (props: any) => (
  <GenericPhoneFrame
    {...props}
    cornerRadius={24} // Distinctly rounded but not as much as iPhone
    bezelWidth={4}
    cameraType="punch-hole"
    frameColor={props.frameColor || '#3C4043'}
  />
);
