import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack, Link } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto: hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];


const Header = () => {
  const handleClick = (anchor) => () => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  const astyle = {
    margin: "10px"
  }
  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      translateY={0}
      transitionProperty="transform"
      transitionDuration=".3s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="#18181b"
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={16}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav>
            <a href="mailto: hello@example.com" target="_blank" style={astyle}>
              <FontAwesomeIcon icon={faEnvelope} size="2x"  />
            </a>
          
            <a href="https://github.com" target="_blank"  style={astyle}>
              <FontAwesomeIcon icon={faGithub}  size="2x" />
            </a>

             <a href="https://www.linkedin.com" target="_blank"  style={astyle}>
              <FontAwesomeIcon icon={faLinkedin} size="2x" />
            </a>
             <a href="https://medium.com" target="_blank"  style={astyle}>
              <FontAwesomeIcon icon={faMedium} size="2x" />
            </a>
             <a href="https://stackoverflow.com" target="_blank"  style={astyle}>
              <FontAwesomeIcon icon={faStackOverflow} size="2x" />
            </a>
          </nav>
          <nav>
            <HStack spacing={8}>
              {/* Add links to Projects and Contact me section */}
              <a href="/#projects" target="_blank">Projects</a>
              <a href="/#contact-me" target="_blank">Contact me</a>
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};
export default Header;
