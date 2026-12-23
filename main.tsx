
import ast
import math
import operator

from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.gridlayout import GridLayout
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.core.window import Window


class Calculator(BoxLayout):

    def __init__(self, **kwargs):
        super().__init__(orientation="vertical", padding=10, spacing=8, **kwargs)

        self.expression = ""

        self.display = Label(
            text="0",
            font_size=42,
            halign="right",
            valign="middle",
            size_hint=(1, 0.25),
            color=(1, 1, 1, 1)
        )
        self.display.bind(size=self.update_text_size)
        self.add_widget(self.display)

        buttons = [
            ["AC", "DEL", "%", "÷"],
            ["7", "8", "9", "×"],
            ["4", "5", "6", "-"],
            ["1", "2", "3", "+"],
            ["√", "0", ".", "="]
        ]

        grid = GridLayout(cols=4, spacing=7)

        for row in buttons:
            for symbol in row:
                button = Button(
                    text=symbol,
                    font_size=27,
                    background_normal="",
                    background_color=(0.18, 0.18, 0.22, 1),
                    color=(1, 1, 1, 1)
                )
                button.bind(on_press=self.press)
                grid.add_widget(button)

        self.add_widget(grid)

    def update_text_size(self, instance, size):
        instance.text_size = size

    def press(self, button):
        value = button.text

        if value == "AC":
            self.expression = ""

        elif value == "DEL":
            self.expression = self.expression[:-1]

        elif value == "=":
            self.calculate()

        elif value == "√":
            self.expression += "sqrt("

        elif value == "%":
            self.expression += "/100"

        else:
            conversions = {"×": "*", "÷": "/"}
            self.expression += conversions.get(value, value)

        self.display.text = self.expression if self.expression else "0"

    def calculate(self):
        try:
            tree = ast.parse(self.expression, mode="eval")

            allowed_operators = {
                ast.Add: operator.add,
                ast.Sub: operator.sub,
                ast.Mult: operator.mul,
                ast.Div: operator.truediv,
                ast.Pow: operator.pow,
                ast.Mod: operator.mod
            }

            def evaluate(node):
                if isinstance(node, ast.Expression):
                    return evaluate(node.body)

                if isinstance(node, ast.Constant):
                    if isinstance(node.value, (int, float)):
                        return node.value
                    raise ValueError("Invalid number")

                if isinstance(node, ast.BinOp):
                    op_type = type(node.op)
                    if op_type not in allowed_operators:
                        raise ValueError("Invalid operator")
                    return allowed_operators[op_type](
                        evaluate(node.left),
                        evaluate(node.right)
                    )

                if isinstance(node, ast.UnaryOp):
                    number = evaluate(node.operand)
                    if isinstance(node.op, ast.UAdd):
                        return number
                    if isinstance(node.op, ast.USub):
                        return -number

                if isinstance(node, ast.Call):
                    if (isinstance(node.func, ast.Name)
                            and node.func.id == "sqrt"
                            and len(node.args) == 1
                            and not node.keywords):
                        return math.sqrt(evaluate(node.args[0]))

                raise ValueError("Invalid expression")

            result = evaluate(tree)

            if not math.isfinite(result):
                raise ValueError("Invalid result")

            if isinstance(result, float) and result.is_integer():
                result = int(result)

            self.expression = str(result)
            self.display.text = self.expression

        except Exception:
            self.expression = ""
            self.display.text = "Error"


class CalculatorApp(App):

    def build(self):
        Window.clearcolor = (0.08, 0.08, 0.10, 1)
        return Calculator()


if __name__ == "__main__":
    CalculatorApp().run()
import ast
import math
import operator

from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.gridlayout import GridLayout
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.core.window import Window


class Calculator(BoxLayout):

    def __init__(self, **kwargs):
        super().__init__(orientation="vertical", padding=10, spacing=8, **kwargs)

        self.expression = ""

        self.display = Label(
            text="0",
            font_size=42,
            halign="right",
            valign="middle",
            size_hint=(1, 0.25),
            color=(1, 1, 1, 1)
        )
        self.display.bind(size=self.update_text_size)
        self.add_widget(self.display)

        buttons = [
            ["AC", "DEL", "%", "÷"],
            ["7", "8", "9", "×"],
            ["4", "5", "6", "-"],
            ["1", "2", "3", "+"],
            ["√", "0", ".", "="]
        ]

        grid = GridLayout(cols=4, spacing=7)

        for row in buttons:
            for symbol in row:
                button = Button(
                    text=symbol,
                    font_size=27,
                    background_normal="",
                    background_color=(0.18, 0.18, 0.22, 1),
                    color=(1, 1, 1, 1)
                )
                button.bind(on_press=self.press)
                grid.add_widget(button)

        self.add_widget(grid)

    def update_text_size(self, instance, size):
        instance.text_size = size

    def press(self, button):
        value = button.text

        if value == "AC":
            self.expression = ""

        elif value == "DEL":
            self.expression = self.expression[:-1]

        elif value == "=":
            self.calculate()

        elif value == "√":
            self.expression += "sqrt("

        elif value == "%":
            self.expression += "/100"

        else:
            conversions = {"×": "*", "÷": "/"}
            self.expression += conversions.get(value, value)

        self.display.text = self.expression if self.expression else "0"

    def calculate(self):
        try:
            tree = ast.parse(self.expression, mode="eval")

            allowed_operators = {
                ast.Add: operator.add,
                ast.Sub: operator.sub,
                ast.Mult: operator.mul,
                ast.Div: operator.truediv,
                ast.Pow: operator.pow,
                ast.Mod: operator.mod
            }

            def evaluate(node):
                if isinstance(node, ast.Expression):
                    return evaluate(node.body)

                if isinstance(node, ast.Constant):
                    if isinstance(node.value, (int, float)):
                        return node.value
                    raise ValueError("Invalid number")

                if isinstance(node, ast.BinOp):
                    op_type = type(node.op)
                    if op_type not in allowed_operators:
                        raise ValueError("Invalid operator")
                    return allowed_operators[op_type](
                        evaluate(node.left),
                        evaluate(node.right)
                    )

                if isinstance(node, ast.UnaryOp):
                    number = evaluate(node.operand)
                    if isinstance(node.op, ast.UAdd):
                        return number
                    if isinstance(node.op, ast.USub):
                        return -number

                if isinstance(node, ast.Call):
                    if (isinstance(node.func, ast.Name)
                            and node.func.id == "sqrt"
                            and len(node.args) == 1
                            and not node.keywords):
                        return math.sqrt(evaluate(node.args[0]))

                raise ValueError("Invalid expression")

            result = evaluate(tree)

            if not math.isfinite(result):
                raise ValueError("Invalid result")

            if isinstance(result, float) and result.is_integer():
                result = int(result)

            self.expression = str(result)
            self.display.text = self.expression

        except Exception:
            self.expression = ""
            self.display.text = "Error"


class CalculatorApp(App):

    def build(self):
        Window.clearcolor = (0.08, 0.08, 0.10, 1)
        return Calculator()


if __name__ == "__main__":
    CalculatorApp().run()
