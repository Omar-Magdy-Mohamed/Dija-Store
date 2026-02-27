import { Container, Flex, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from "react-router-dom";
import { IoIosSunny } from "react-icons/io";
import { IoMoon } from "react-icons/io5";
import { useColorMode } from "@chakra-ui/react";
import { TbTopologyStarRing3 } from "react-icons/tb";
import { IconButton } from "@chakra-ui/react";
// import { useProductStore } from '../store/product.js';
import { IoAdd } from "react-icons/io5";
import { Image } from "@chakra-ui/react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const { colorMode, toggleColorMode} = useColorMode();

  return (
    <Container maxW={"1140px"} px={4} >
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={'space-between'}
        flexDir={
          {base:"column",
            sm:"row"
          }
        }
      >

        <Text as="div"
            bgGradient='linear(to-l, #7928CA, #FF0080)'
            bgClip='text'
            fontSize={{ base: 22, sm: 28 }}
            fontWeight='extrabold'
            textAlign= {'center'}
        >
        </Text>
          <HStack spacing={3} align="center">
            <Image src={logo} alt="Dija Store Logo"  boxSize="40px" objectFit="contain"/>
            <Link to="/">Welcome To Dija Store</Link>
          </HStack>


        <HStack spacing={8} align="center">
          <Link to="/create">
            <IconButton icon={<IoAdd size={22} />} />
          </Link>

          <IconButton
            onClick={toggleColorMode}
            icon={colorMode === "light" ? <IoMoon /> : <IoIosSunny />}
          />
        </HStack>
      </Flex>
    </Container>
  )
}

export default Navbar