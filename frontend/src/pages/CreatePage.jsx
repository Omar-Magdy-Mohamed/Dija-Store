import { Box, Container, Heading, useColorModeValue, VStack, useToast  } from '@chakra-ui/react';
import React, { useState } from 'react'
import { useProductStore } from "../store/product";
import { Button } from "@chakra-ui/react";

const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
      name: "",
      material: "",
      size : "",
      price: "",
      image : "",
    });
    
    const toast = useToast();

    const { createProduct } = useProductStore();
    const handleAddProduct = async () => {
      const {success, message} = await createProduct(newProduct);
      if (!success) {
        toast({
          title: "Error",
          description: message,
          status: "error",
          duration: 5000,
          isClosable: true,
        })
      } else {
        toast({
          title: "Success",
          description: message,
          status: "success",
          duration: 5000,
          isClosable: true,
        })
      }
    };


  return (
    <Container maxW={"Container.sm"}>
      <VStack
        spacing = {8}
      >
        <Heading as={'h1'} size={'2xl'} textAlign={'center'} mb={8}>
          Create New Product
        </Heading>
        <Box 
          w={'full'} bg={useColorModeValue('white', 'gray.900')}
          p={6} rounded={'lg'} shadow={'md'}
        >
          <VStack spacing={4}>
            
            
            <input 
              placeholder='Name Of Product'
              name = 'name'
              value={newProduct.name}
              onChange={(event) =>
                setNewProduct({
                  ...newProduct,
                  name: event.target.value
                })}
            />
            <input
              placeholder='Material Of Product'
              name='material'
              value={newProduct.material}
              onChange={(event) =>
                setNewProduct({
                  ...newProduct,
                  material: event.target.value
                })}
            />
            <input 
              placeholder='The Size Of Product'
              name='size'
              type='text'
              value={newProduct.size}
              onChange={(event) => 
                setNewProduct({
                  ...newProduct,
                  size: event.target.value
                })
              }
            />

            <input 
              placeholder="Price Of Product"
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(event) =>
                setNewProduct({
                  ...newProduct,
                  price: Number(event.target.value)
                })
              }
            />

            <input 
              placeholder="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(event) =>
                setNewProduct({
                  ...newProduct,
                  image: event.target.value
                })
              }
            />

              <Button
                colorScheme="blue"
                onClick={handleAddProduct}
                w="full"
                size="lg"
              >
                Add Product
              </Button>

          </VStack>
        </Box>
      </VStack>
    </Container>
  )
}

export default CreatePage;