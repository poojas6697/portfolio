import React from "react";
import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const greeting = "Hello, I am Pooja!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

// Implement the UI for the LandingSection component according to the instructions.
// Use a combination of Avatar, Heading and VStack components.

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
    <VStack spacing={4}>
         <Avatar name="Pooja" src="https://lh3.googleusercontent.com/a/ACg8ocLujviwIFFfij27JwABWLsFCGX-1Tr3t2aimhkC4MKNFPMr1Pn86A=s288-c-no" size="1x">
         </Avatar>
         <p>{greeting}</p>
        <Heading as="h6">{bio1}</Heading>
        <Heading as="h6">{bio2}</Heading>
    </VStack>
  </FullScreenSection>
 
);

export default LandingSection;
