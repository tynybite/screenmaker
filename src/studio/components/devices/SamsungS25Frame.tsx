import React from 'react';
import { GenericPhoneFrame } from './GenericPhoneFrame';

export const SamsungS25Frame = (props: any) => (
  <GenericPhoneFrame
    {...props}
    cornerRadius={4} // Sharper corners
    bezelWidth={3}  // Minimal bezel
    cameraType="punch-hole"
    frameColor={props.frameColor || '#1C1C1C'}
  />
);
