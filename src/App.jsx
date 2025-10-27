import Alert from './Alert'
import { Button } from './Buttons'
import Card from './Card'
import NavLink from './NavLink'
import Badge from './Badge'

export default function App() {
    return (
        <div>

            <NavLink linkText='Home' />
            <NavLink linkText='About' />
            <NavLink linkText='Services' />
            <NavLink linkText='Products' />
            <NavLink linkText='Contacts' />

            <Button text='OK' ></Button>
            <Button text='Cancel' ></Button>
            <Button text='Save' ></Button>
            <Button text='Update' ></Button>

            <hr />
            <Alert header='Saved Successfully' msg='You data has been saved!' />
            <Alert header='Cannot Update' msg='We have an issue updating your content' />
            <Alert header='You info is secure' />
            <Alert header='Data will be deleted soon' />

            <hr />
            <Card header='Saved Successfully'>
                <div>
                    <p>Lorem ipsum dolor sit.</p>
                </div>
                <hr />
                <section>
                    <article>
                        <h5>Next Content</h5>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, ex!</p>
                    </article>
                </section>
                <div>
                    <h3>This is a subtitle</h3>
                    <p>Lorem ipsum dolor sit amet.</p>
                    <ul>
                        <li>Lorem, ipsum dolor.</li>
                        <li>Ad, cumque laudantium!</li>
                        <li>Magnam, inventore expedita?</li>
                        <li>Numquam, doloremque repellendus!</li>
                    </ul>
                    <hr/>
                    
                      <div>
<span class="badge text-bg-secondary">Code. Create. Inspire. 💻</span>
<span class="badge text-bg-primary">Keep shining ✨</span>
<span class="badge text-bg-warning">Be your own kind of beautiful 🌸
</span>
<span class="badge text-bg-info">Dream big, work hard 💪</span>
<span class="badge text-bg-success">Believe in yourself 🌟</span>
<span class="badge text-bg-danger">Stay positive, work smart 💼</span>


<hr/>
<h1> <span class="badge text-bg-secondary">Queen of my world 👑</span></h1>
<h2> <span class="badge text-bg-primary">Sparkle every day ✨</span></h2>
<h3> <span class="badge text-bg-info">Sweet but smart 🍬</span></h3>
<h4> <span class="badge text-bg-success">Classy & fabulous 💋</span></h4>
<h5> <span class="badge text-bg-danger">Just me 💖</span></h5>
<h6> <span class="badge text-bg-light">Knowledge is power 💡</span></h6>
<hr/>




        </div>
                </div>
            </Card>
            {/* <Card header='Cannot Update' />
            <Card header='Delete in Progress' /> */}
        </div>
    )
}

