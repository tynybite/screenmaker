import React from 'react';
import { GenericPhoneFrame } from './GenericPhoneFrame';

export const IPhone17Frame = (props: any) => (
  <GenericPhoneFrame
    {...props}
    cornerRadius={50}
    bezelWidth={5}
    cameraType="dynamic-island"
    // Use user-provided frameColor or default
    frameColor={props.frameColor || '#32394F'}
  />
);
