/*

Imagine there is no browser 

Suppose you create a file named "index.html".
-----------------------------------------------------------------
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>

<body>
    <h1>Hello World</h1>
    <p>I am learning JavaScript.</p>
</body>
</html>
_________________________________________________________________

Right now this file is nothing more than text. 

If you open it in Notepad, you'll only see characters. 
_________________________________________________________________
<
h
t
m
l
>
<
b
o
d
y
>
...
_________________________________________________________________

The computer doesn't yet know 
(i) what "<body>" means,
(ii) what "<h1>" means,
(iii) which element is inside another. 

It is just a text file.
-----------------------------------------------------------------

Step 1: Browser loads the file 

Now you double-click the HTML file.

Chrome opens it. 

The first thing Chrome does is.

     Read every character from top to bottom.

Like this
_________________________________________________________________

<
!
D
O
C
T
Y
P
E
...
_________________________________________________________________

This process is called parsing.
-----------------------------------------------------------------

Step 2: Browser recognizes HTML tags

while reading, chrome starts understanding.
_________________________________________________________________
<html>
_________________________________________________________________

Means: 
  "Okay, this is the root element."

Then
_________________________________________________________________
<head>
_________________________________________________________________

means: 

    "Head belongs inside html".

So Chrome is no longer looking at plain text. 

It now understands relationships.
-----------------------------------------------------------------

Step 3: Browser creates objects 

This is the most important step. 

Chrome does NOT keep using the HTML text. 

Instead it creates objects in memory.

Imagine Chrome internally creates something like this. 
_________________________________________________________________
let html = {};
_________________________________________________________________

Then
________________________________________________________________

let head = {};
_________________________________________________________________
Thsese are real JavaScript-like objects stored in memory.
-----------------------------------------------------------------

Step 4: Browser connects the objects 
Now Chrome links them together. 

Instead of 
_________________________________________________________________
<html>
<body>
<h1>
_________________________________________________________________

It creates something like this.
_________________________________________________________________
Document
   │
 html
 ├──────┐
 │       │
head    body
 │      ├───────┐
title   h1      p
_________________________________________________________________
This is called a tree.

Why tree? 

Because every object has a parent and children.

just like
_________________________________________________________________
Grandfather 
father 
You
_________________________________________________________________

Step 5: Why Objects ? 

Suppose HTML stayed as plain text. 

Imagine JavaScript wanted to change.
_________________________________________________________________
<h1>Hello</h1>
_________________________________________________________________

to

_________________________________________________________________
<h1>Welcome</h1>
_________________________________________________________________

Without objects JavaScript would have to 
* search through thousands of characters
* Locate <h1>
* understand where it begins
* understand where it ends 
* replace the text 
* rebuild the page 

very slow. 

Instead Chrome says 

"I already made an object."
_________________________________________________________________
h1 object
________________________________________________________________

So JavaScript simply changes
_________________________________________________________________
textContent
_________________________________________________________________
inside that object

very fast.
-----------------------------------------------------------------

What does one object actually contain ? 

Suppose HTML is 
_________________________________________________________________

<h1 id = "heading">Hello</h1>
_________________________________________________________________

Browser creates something similar to 
_________________________________________________________________
{
  tagName: "H1",

  id: "heading",

  textContent: "Hello",

  className: "",

  style: {},

  Children: [], 

  parent: body
}
_________________________________________________________________

Notice 

It stores

* tag name
* id
* class
* styles 
* children 
* parent 
* text

Everything. 

That is why JavaScript can do 
_________________________________________________________________

heading.textContent = "Welcome";
_________________________________________________________________

because textContent already exists inside the object.
----------------------------------------------------------------

_________________________________________________________________
document
    │
   html
   │
──────────────
│            │
head       body
             │
      ───────────────
      │      │      │
     h1      p    button
_________________________________________________________________

Everything starts from
_________________________________________________________________
document
_________________________________________________________________

That's why every DOM method begins with
_________________________________________________________________
document.querySelector()
_________________________________________________________________

or

_________________________________________________________________
document.getElementById()
_________________________________________________________________

Because document already knows every object.
-----------------------------------------------------------------

Where does JavaScript fit ? 

JavaScript never edits the HTML file. 

 only the object changes. 

 Browser immediately redraws the screen. 
-----------------------------------------------------------------

The Complete Flow
_________________________________________________________________
You write HTML
        │
        ▼
HTML File (Text)
        │
        ▼
Browser reads the text
        │
        ▼
Browser parses HTML
        │
        ▼
Browser creates objects
        │
        ▼
Objects connected into a tree
        │
        ▼
This tree is called the DOM
        │
        ▼
JavaScript accesses the DOM
        │
        ▼
Browser updates the webpage
_________________________________________________________________
 */