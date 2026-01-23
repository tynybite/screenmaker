import React from 'react';
import { GenericPhoneFrame } from './GenericPhoneFrame';

export const OnePlus15Frame = (props: any) => (
  <GenericPhoneFrame
    {...props}
    cornerRadius={18}
    bezelWidth={3}
    cameraType="punch-hole"
    frameColor={props.frameColor || '#2B2B2B'}
  />
);
