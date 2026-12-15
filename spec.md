ixin/
  README.md
  spec.md
1. spec.md — copy this
markdown
# i xin — Book of Trust
# A tiny pseudo-language built from the I Ching framework
# and the Hierarchy of Community

# A casting is a program.
# Each Circle is a mentat object.

casting "name your issue" {
  self:          Self
  nuclear:       NuclearFamily
  clan:          Clan
  extended:      ExtendedFamily
  ally:          Ally
  stranger:      Stranger
}

# Each Circle has two properties:
# polarity: yin | yang
# age: young | old
#
# young = stable. Ready. Knows. Fires.
# old = changing. Blocked. Waiting for input.
# A changing line is a person without understanding.

# Classes

class Self {
  # core. body. measure.
  # where the casting starts
}

class NuclearFamily {
  # family, including bonded spouse and dependent children
  # bond. household. dependents.
}

class Clan {
  # friends who share interests most closely
  # vocational, locational, same core beliefs
  # Clan can overlap. Clan shifts by issue.
  # Think Venn, not ladder.
  # Example: MacGregor Clan contains Healer, King, Blacksmith, Cleric
  # Same person, different Clan, depending on the method called.
}

class ExtendedFamily {
  # family who now have a different clan
  # bond without interest
  # same name, different Clan
}

persistent class Ally {
  # someone with an agreement, codified or not
  # contractual relationship
  # persistent: lives beyond one casting
  # Example: Sun / photosynthesis, Moon / tides
}

class Stranger {
  # furthest circle. not yet known.
  # new person. new system. new place. Future.
  # lazy object: not instantiated until called.
}

# Runtime
# The runtime is Trust.
# It builds a dataflow graph from the six Circles.
# Young nodes fire.
# Old nodes block until their inputs arrive.
# Flip the Old nodes to get the second hexagram.
# First hexagram = where it is.
# Second hexagram = where it goes, if the blind ones see.
2. README.md — copy this
markdown
# i xin

**Book of Trust.**

A tiny pseudo-language for using the I Ching framework
to create a new divination tool.

The Hierarchy of Community is the map.
The Circles are the guide.

- Self
- Nuclear Family
- Clan
- Extended Family
- Ally
- Stranger

A changing line is a person without understanding.

See `spec.md` for the language.
3. Steps to post it to GitHub
Option A — In the browser, no terminal:
Go to github.com, log in.
Top right, + > New repository.
Name: ixin
Description: Book of Trust — a tiny pseudo-language built from the I Ching framework and the Hierarchy of Community
Choose Public.
Check Add a README file. Click Create repository.
Click Add file > Create new file.
Name it spec.md, paste the spec above, click Commit changes.
Click on README.md, click the pencil to edit, replace it with the README above, click Commit changes.
Option B — From your computer, if you use terminal:
bash
mkdir ixin
cd ixin

# save the two files as README.md and spec.md, then:

git init
git add .
git commit -m "ixin v0.1 - Book of Trust"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ixin.git
git push -u origin main
Replace YOUR-USERNAME with your GitHub username. Create the empty repo on github.com first, same as in Option A, but do not check "Add a README" if you are pushing from terminal.
Want me to do the next file next — a Clan.md that explains the Venn / MacGregor idea in language terms?
