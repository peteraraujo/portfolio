import React, { memo } from 'react';
import menuItems from "@/utils/metadata/Routes";
import MenuCore from "@/components/nav/menu/MenuCore";

const Menu = memo(() => {
  return (
    <MenuCore menuItems={menuItems} />
  );
});

Menu.displayName = 'Menu';

export default Menu;
