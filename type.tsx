export type MenuItem = {
itemname: string;
description: string;
category: string | null;
price: number;
intensity: string;
image: string | null;
ingredients: string[];

};

export type RootStackParamList = {
WelcomeScreen: undefined;
HomeScreen: undefined;
ManageScreen: {
items: MenuItem[];
setItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};
};

/* 
--Code Attribution
  Author: W3Schools
  Title: TypeScript Tutorial
  date published: n.d
  link/URL: https://www.w3schools.com/typescript/
  Date accessed: 24/09/2025
*/