import "./styles.css";
import { DropdownList, createDropdownListElement, createDropdownListToggle } from "./dropdownList.js";
import { DropdownItem } from "./dropdownItem.js";

const dummy = () => {
  console.log("click!");
  return;
};

const editItem = new DropdownItem("edit", dummy);
const deleteItem = new DropdownItem("delete", dummy);
const stylesItem = new DropdownItem("styles", dummy);

const itemList = [editItem, deleteItem, stylesItem];

const dropdownList = new DropdownList(itemList);
const dropdownListElement =
  createDropdownListElement(dropdownList);

const toggleElement = document.querySelector(".dropdown-toggle");

createDropdownListToggle(dropdownListElement, toggleElement);

const container = document.querySelector(".container");
container.appendChild(toggleElement);
