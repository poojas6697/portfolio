import { Heading, HStack, Image, Text, VStack,Button, Link} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <>
       <VStack spacing={4} overflow="hidden" align="start" p={4} bg="white">
        <Image src={imageSrc} alt={title}></Image>
        <VStack spacing={2} >
          <Heading as="h5" size="md" color="black" fontFamily="sans-serif"> {title}</Heading>
          <Text color="gray.600">{description}</Text>
        </VStack>
        <HStack spacing={2}>
          <Button
          variant="link"
          color="gray.600"
          rightIcon={<FontAwesomeIcon icon={faArrowRight} />}
        >
          See More
        </Button>
        </HStack>
       </VStack>
    </>
  )
};
export default Card;
