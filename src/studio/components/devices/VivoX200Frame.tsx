import React from 'react';
import { GenericPhoneFrame } from './GenericPhoneFrame';

export const VivoX200Frame = (props: any) => (
  <GenericPhoneFrame
    {...props}
    cornerRadius={16}
    bezelWidth={2} // Very thin bezel
    cameraType="punch-hole"
    frameColor={props.frameColor || '#004A7F'} // Signature blueish tint default
  />
);
